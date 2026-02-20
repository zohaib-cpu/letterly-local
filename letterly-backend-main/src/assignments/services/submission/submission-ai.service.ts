import {
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryRunner, Repository } from 'typeorm';
import { Submission } from '../../entities/submission.entity';
import { SubmissionDto } from '../../dto/submission/submission.dto';
import { plainToInstance } from 'class-transformer';
import { SUBMISSION_STATUS_TYPE } from '../../constants/submission-status-type.constant';
import { SUBMISSION_TYPE_USAGE_TYPE } from '../../constants/submission-type-usage-type.constant';
import { FeedbackKnowledgePointService } from '../feedback/feedback-knowledge-point.service';
import { AIService } from '../../../ai/services/ai.service';
import { FEEDBACK_KNOWLEDGE_POINT_SOURCE } from '../../constants/feedback-knowledge-point-source.constant';
import { SUBMISSION_TYPE } from '../../constants/submission-type.constant';
import { AssignmentStatus } from '../../entities/assignment-status.entity';
import { AssignmentDto } from '../../dto/assignment/assignment.dto';
import { FeedbackKnowledgePointDto } from '../../dto/feedback/feedback-knowledge-point.dto';
import { KnowledgePointGroupedDto } from '../../dto/knowledge-point/knowledge-point-grouped.dto';
import { ASSIGNMENT_OVERALL_STATUS_TYPE } from '../../constants/assignment-overall-status-type.constant';
import { AssignmentOverallStatusType } from '../../entities/assignment-overall-status-type.entity';
import { ClassTopicDto } from '../../../classes/dto/class-topic/class-topic.dto';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { UserReq } from '../../../auth/types/user-req.type';
import { KnowledgePointService } from '../knowledge-point/knowledge-point.service';
import { USER_TYPE } from '../../../user/constants/user-type.constant';
import { FEEDBACK_TYPE } from '../../constants/feedback-type.constant';

@Injectable()
export class SubmissionAIService {
  private readonly logger = new Logger(SubmissionAIService.name);

  constructor(
    @InjectRepository(Submission)
    private readonly submissionRepository: Repository<Submission>,
    private readonly feedbackKnowledgePointService: FeedbackKnowledgePointService,
    private readonly aiService: AIService,
    private readonly knowledgePointService: KnowledgePointService,
  ) {}

  async reprocess(
    organization: OrganizationDto,
    user: UserReq,
    assignment: AssignmentDto,
    classTopic: ClassTopicDto,
    id: number,
  ) {
    const userType = Number(user.userType);

    if (userType !== USER_TYPE.COACH) {
      throw new ForbiddenException(
        'User is not authorized to reprocess a submission',
      );
    }

    const queryBuilder =
      this.submissionRepository.createQueryBuilder('submission');

    queryBuilder.andWhere('submission.autosaveContent IS NOT NULL');

    queryBuilder.innerJoinAndSelect('submission.assignment', 'assignment');
    queryBuilder.innerJoinAndSelect('submission.student', 'student');
    queryBuilder.innerJoinAndSelect('assignment.classTopic', 'classTopic');

    queryBuilder.leftJoinAndSelect('classTopic.class', 'class');

    queryBuilder.innerJoinAndSelect(
      'assignment.assignmentClassification',
      'assignmentClassification',
    );

    queryBuilder.innerJoinAndSelect(
      'submission.submissionType',
      'submissionType',
    );

    queryBuilder.innerJoinAndSelect(
      'submission.submissionStatusType',
      'submissionStatusType',
    );

    queryBuilder.innerJoinAndSelect(
      'submissionType.submissionTypeUsageType',
      'submissionTypeUsageType',
    );

    queryBuilder.innerJoinAndSelect(
      'assignment.assignmentType',
      'assignmentType',
    );

    queryBuilder.innerJoinAndSelect('submission.organization', 'organization');

    queryBuilder.leftJoinAndMapOne(
      'assignment.assignmentStatus',
      AssignmentStatus,
      'assignmentStatus',
      'assignmentStatus.assignment = submission.assignment',
    );

    queryBuilder.leftJoinAndMapOne(
      'assignmentStatus.assignmentOverallStatusType',
      AssignmentOverallStatusType,
      'assignmentOverallStatusType',
      'assignmentOverallStatusType.id = assignmentStatus.assignmentOverallStatusTypeId',
    );

    queryBuilder.leftJoinAndMapOne(
      'assignmentStatus.latestFeedback',
      Submission,
      'latestFeedback',
      'latestFeedback.id = assignmentStatus.latestFeedbackId',
    );

    queryBuilder.leftJoinAndSelect(
      'latestFeedback.submissionType',
      'latestFeedbackSubmissionType',
    );

    queryBuilder.leftJoinAndSelect(
      'latestFeedbackSubmissionType.submissionTypeUsageType',
      'latestFeedbackSubmissionTypeUsageType',
    );

    const submission = await queryBuilder
      .andWhere('submission.id = :id', { id })
      .limit(1)
      .getOne();

    if (!submission) {
      throw new NotFoundException(`Submission ${id} not found`);
    }

    const knowledgePoints = await this.knowledgePointService.getKnowledgePoints(
      submission.assignment.id,
      submission.assignment?.classTopic?.id,
      submission.assignment?.classTopic?.class?.id,
      submission.organization.id,
    );

    if (knowledgePoints.length === 0) {
      throw new InternalServerErrorException(
        `No knowledge points found for submission ${submission.id}`,
      );
    }

    const KPS =
      await this.knowledgePointService.prepareKnowledgePointsForAI(
        knowledgePoints,
      );

    const AIResponse = (await this.aiService.processMessage(
      SubmissionAIService.parseArrayToText(submission.autosaveContent),
      KPS.KPS,
      KPS.KPS_COUNT,
      submission.id,
      submission.organization.id,
    )) as any;

    const knowledgePointsObjects = knowledgePoints.flatMap(
      (group) => group.knowledgePoints,
    );

    const uniqueKnowledgePoints = new Set();

    const data = AIResponse.reduce((acc, feedback) => {
      if (!uniqueKnowledgePoints.has(feedback.KnowledgePointId)) {
        uniqueKnowledgePoints.add(feedback.KnowledgePointId);

        const knowledgePointObject = knowledgePointsObjects.find(
          (kp) => Number(kp.id) === Number(feedback.KnowledgePointId),
        );

        const isStrength = Number(feedback['Score (From 1 to 10)']) > 5;

        acc.push({
          assignment: submission.assignment.id,
          knowledgePoint: knowledgePointObject,
          submission: submission.id,
          feedbackKnowledgePointSource: {
            id: FEEDBACK_KNOWLEDGE_POINT_SOURCE.AI,
          },
          feedbackType: {
            id: isStrength ? FEEDBACK_TYPE.STRENGTH : FEEDBACK_TYPE.WEAKNESS,
            code: isStrength ? 'STRENGTH' : 'WEAKNESS',
            feedbackType: isStrength ? 'STRENGTH' : 'WEAKNESS',
          },
          feedback: feedback.Feedback,
          sequenceOfText: feedback['Essay Sequence of Text'],
          paragraphNumber: feedback['ParagraphNumber'] || 0,
          grade: feedback['Score (From 1 to 10)'],
        });
      }
      return acc;
    }, []);

    return data;
  }

  async cleanupSubmissions(): Promise<void> {
    const submissionsToCleanup = await this.submissionRepository
      .createQueryBuilder('submission')
      .where(
        "submission.processing = true AND submission.processingStartedAt < NOW() - INTERVAL '5 minutes' AND submission.autosaveContent IS NOT NULL",
      )
      .innerJoinAndSelect('submission.submissionType', 'submissionType')
      .getMany();

    if (submissionsToCleanup.length > 0) {
      this.logger.log(
        `Cleaning up ${submissionsToCleanup.length} submissions: ${submissionsToCleanup.map(
          (submission) => submission.id,
        )}`,
      );

      const queryRunner =
        this.submissionRepository.manager.connection.createQueryRunner(
          'master',
        );

      await queryRunner.connect();

      try {
        await queryRunner.startTransaction();

        for await (const submission of submissionsToCleanup) {
          await queryRunner.manager.update(Submission, submission.id, {
            processing: false,
            processingStartedAt: null,
            submissionStatusType: {
              id: SUBMISSION_STATUS_TYPE.SUBMITTED,
            },
            processingAttempts: 100,
          });

          await queryRunner.manager.update(
            AssignmentStatus,
            {
              latestSubmission: {
                id: submission.id,
              },
            },
            {
              submissionStatusType: {
                id: SUBMISSION_STATUS_TYPE.SUBMITTED,
              },
              assignmentOverallStatusType: {
                id: ASSIGNMENT_OVERALL_STATUS_TYPE[
                  `DRAFT_${submission.submissionType.round}`
                ],
              },
            },
          );
        }

        await queryRunner.commitTransaction();
      } catch (error) {
        await queryRunner.rollbackTransaction();
        throw error;
      } finally {
        await queryRunner.release();
      }
    }
  }

  async findAllForAIFeedback(limit: number = 10): Promise<SubmissionDto[]> {
    const queryBuilder =
      this.submissionRepository.createQueryBuilder('submission');

    queryBuilder.where(
      'submission.submissionStatusTypeId = :status AND submission.processing = false AND submission.processingAttempts < 3',
      {
        status: SUBMISSION_STATUS_TYPE.SUBMITTED,
      },
    );

    queryBuilder.andWhere('submission.autosaveContent IS NOT NULL');

    // TODO: data sent by the student / coach cannot be empty - where to find this? autosaveContent is ok?

    queryBuilder.innerJoinAndSelect('submission.assignment', 'assignment');

    queryBuilder.innerJoinAndSelect('submission.student', 'student');

    queryBuilder.innerJoinAndSelect('assignment.classTopic', 'classTopic');

    queryBuilder.leftJoinAndSelect('classTopic.class', 'class');

    queryBuilder.innerJoinAndSelect(
      'assignment.assignmentClassification',
      'assignmentClassification',
    );

    queryBuilder.innerJoinAndSelect(
      'submission.submissionType',
      'submissionType',
    );

    queryBuilder.innerJoinAndSelect(
      'submission.submissionStatusType',
      'submissionStatusType',
    );

    queryBuilder.innerJoinAndSelect(
      'submissionType.submissionTypeUsageType',
      'submissionTypeUsageType',
    );

    queryBuilder.innerJoinAndSelect(
      'assignment.assignmentType',
      'assignmentType',
    );

    queryBuilder.innerJoinAndSelect('submission.organization', 'organization');

    queryBuilder.leftJoinAndMapOne(
      'assignment.assignmentStatus',
      AssignmentStatus,
      'assignmentStatus',
      'assignmentStatus.assignment = submission.assignment',
    );

    queryBuilder.leftJoinAndMapOne(
      'assignmentStatus.assignmentOverallStatusType',
      AssignmentOverallStatusType,
      'assignmentOverallStatusType',
      'assignmentOverallStatusType.id = assignmentStatus.assignmentOverallStatusTypeId',
    );

    queryBuilder.leftJoinAndMapOne(
      'assignmentStatus.latestFeedback',
      Submission,
      'latestFeedback',
      'latestFeedback.id = assignmentStatus.latestFeedbackId',
    );

    queryBuilder.leftJoinAndSelect(
      'latestFeedback.submissionType',
      'latestFeedbackSubmissionType',
    );

    queryBuilder.leftJoinAndSelect(
      'latestFeedbackSubmissionType.submissionTypeUsageType',
      'latestFeedbackSubmissionTypeUsageType',
    );

    queryBuilder.andWhere(
      'submissionStatusType.id = :submissionStatusTypeId AND submission.closed = true',
      {
        submissionStatusTypeId: SUBMISSION_STATUS_TYPE.SUBMITTED,
      },
    );

    queryBuilder.andWhere(
      'submissionTypeUsageType.id = :submissionTypeUsageTypeId',
      {
        submissionTypeUsageTypeId: SUBMISSION_TYPE_USAGE_TYPE.DRAFT,
      },
    );

    queryBuilder
      .andWhere(
        '(latestFeedback.id IS NULL OR latestFeedbackSubmissionType.round < submissionType.round)',
      )
      .orderBy('submission.createdAt', 'DESC');

    queryBuilder.limit(limit);

    const { entities } = await queryBuilder.getRawAndEntities();

    return plainToInstance(SubmissionDto, entities, {
      excludeExtraneousValues: true,
    });
  }

  async saveAiKpFeedback(
    queryRunner: QueryRunner,
    submission: SubmissionDto,
    AIResponse: any,
    allKnowledgePoints: KnowledgePointGroupedDto[],
  ) {
    const uniqueKnowledgePoints = new Set();

    const data = AIResponse.reduce((acc, feedback) => {
      if (!uniqueKnowledgePoints.has(feedback.KnowledgePointId)) {
        uniqueKnowledgePoints.add(feedback.KnowledgePointId);
        acc.push({
          assignment: submission.assignment.id,
          knowledgePoint: feedback.KnowledgePointId,
          submission: submission.id,
          feedback: feedback.Feedback,
          sequenceOfText: feedback['Essay Sequence of Text'],
          paragraphNumber: feedback['ParagraphNumber'] || 0,
          grade: feedback['Score (From 1 to 10)'],
        });
      }
      return acc;
    }, []);

    // Create a Map to track which knowledge points we've already added
    const knowledgePointMap = new Map();
    data.forEach((item) => {
      knowledgePointMap.set(Number(item.knowledgePoint), true);
    });

    // Add missing knowledge points with grade 0
    for (const group of allKnowledgePoints) {
      for (const kp of group.knowledgePoints) {
        const knowledgePointId = Number(kp.id);
        if (!knowledgePointMap.has(knowledgePointId)) {
          data.push({
            assignment: submission.assignment.id,
            knowledgePoint: kp.id,
            submission: submission.id,
            feedback: '',
            sequenceOfText: '',
            paragraphNumber: 0,
            grade: 0,
          });
          // Mark this knowledge point as added to prevent duplicates
          knowledgePointMap.set(knowledgePointId, true);
        }
      }
    }

    // Final uniqueness check to ensure no duplicates
    const finalData = [];
    const processedKnowledgePoints = new Set();

    for (const item of data) {
      const knowledgePointId = Number(item.knowledgePoint);

      if (!processedKnowledgePoints.has(knowledgePointId)) {
        processedKnowledgePoints.add(knowledgePointId);
        finalData.push(item);
        this.logger.log(
          `Saving feedback for submission: ${submission.id}, grade: ${item.grade}, knowledgePoint: ${item.knowledgePoint}`,
        );
      } else {
        this.logger.warn(
          `Skipping duplicate knowledge point: ${knowledgePointId} for submission: ${submission.id}`,
        );
      }
    }

    try {
      const feedback = await this.feedbackKnowledgePointService.upsertMany(
        queryRunner,
        submission.assignment,
        submission,
        finalData,
        FEEDBACK_KNOWLEDGE_POINT_SOURCE.AI,
      );
      return feedback;
    } catch (error) {
      this.logger.error(`Error saving AI KP feedback: ${error.message}`);
      throw error; // Re-throw to be caught by the parent try-catch
    }
  }

  async getFeedback(queryRunner: QueryRunner, submission: SubmissionDto) {
    const currentRound = Math.max(submission.submissionType.round, 1);

    const submissionType = SUBMISSION_TYPE[`FEEDBACK_${currentRound}`];

    const feedbackExists = await queryRunner.manager.findOne(Submission, {
      where: {
        organization: { id: submission.organization.id },
        assignment: { id: submission.assignment.id },
        student: { id: submission.student.id },
        submissionType: { id: submissionType },
      },
      relations: [
        'submissionType',
        'organization',
        'assignment',
        'student',
        'submissionStatusType',
      ],
    });

    return feedbackExists;
  }

  async saveAiFeedback(queryRunner: QueryRunner, submission: SubmissionDto) {
    // Create new feedback for the submission
    const feedbackExists = await this.getFeedback(queryRunner, submission);

    if (feedbackExists) {
      this.logger.log(
        `SAVE-AI-FEEDBACK: Feedback already exists for submission: ${submission.id}`,
      );
      return plainToInstance(SubmissionDto, feedbackExists, {
        excludeExtraneousValues: true,
      });
    }

    const currentRound = Math.max(submission.submissionType.round, 1);

    const submissionType = SUBMISSION_TYPE[`FEEDBACK_${currentRound}`];

    const feedback = await queryRunner.manager.save(
      queryRunner.manager.create(Submission, {
        organization: { id: submission.organization.id },
        assignment: { id: submission.assignment.id },
        student: { id: submission.student.id },
        submissionType: { id: submissionType },
        submissionStatusType: { id: SUBMISSION_STATUS_TYPE.WORKING },
        submissionAt: new Date(),
        feedbackDue: new Date(
          Date.now() + submission.assignment.turnAroundTime * 60 * 60 * 1000,
        ),
      }),
    );

    await this.updateSubmissionContent(
      queryRunner,
      feedback.id,
      submission.autosaveContent,
    );

    return plainToInstance(SubmissionDto, feedback, {
      excludeExtraneousValues: true,
    });
  }

  async processSubmission(
    submission: SubmissionDto,
    KPS: { KPS: string; KPS_COUNT: number },
    allKnowledgePoints: KnowledgePointGroupedDto[],
  ) {
    const queryRunner =
      this.submissionRepository.manager.connection.createQueryRunner('master');

    // Check if submission has been processed more than 5 times
    if (submission.processingAttempts >= 2) {
      try {
        await this.processFailedSubmission(queryRunner, submission);
      } catch (error) {
        this.logger.error(
          `Error processing failed submission ${submission.id}: ${error.message}`,
        );
      }
      return;
    }

    this.logger.debug(`Set in progress for submission: ${submission.id}`);

    try {
      await this.setInProgress(queryRunner, submission.id);
    } catch (error) {
      this.logger.error(
        `Error setting submission ${submission.id} to in progress: ${error.message}`,
      );
    }

    this.logger.debug(
      `Setting assignment status ${submission.assignment.id} for student ${submission.student.id} to status processing`,
    );

    try {
      await this.updateAssignmentStatus(
        queryRunner,
        submission.assignment,
        submission.student.id,
        {
          assignmentOverallStatusType: {
            id: ASSIGNMENT_OVERALL_STATUS_TYPE.PROCESSING,
          },
        },
      );
    } catch (error) {
      this.logger.error(
        `Error updating assignment status ${submission.assignment.id} for student ${submission.student.id}: ${error.message}`,
      );
    }

    this.logger.debug(`Starting transaction for submission ${submission.id}`);

    await queryRunner.connect();
    await queryRunner.startTransaction();

    await queryRunner.query('SET LOCAL statement_timeout = 90000');

    try {
      const firstFeedbackCheck = await this.getFeedback(
        queryRunner,
        submission,
      );

      if (firstFeedbackCheck) {
        this.logger.log(
          `PROCESS-SUBMISSION-1: Feedback already exists for submission: ${submission.id}`,
        );

        await this.setProcessed(
          queryRunner,
          submission.id,
          firstFeedbackCheck.id,
        );

        await this.updateAssignmentStatus(
          queryRunner,
          submission.assignment,
          submission.student.id,
          {
            latestFeedback: firstFeedbackCheck.id,
            submissionStatusType: {
              id: SUBMISSION_STATUS_TYPE.SUBMITTED,
            },
            assignmentOverallStatusType: {
              id: ASSIGNMENT_OVERALL_STATUS_TYPE[
                `DRAFT_${submission.submissionType.round}`
              ],
            },
          },
        );

        await queryRunner.commitTransaction();
        return;
      }

      this.logger.debug(`Processing submission ${submission.id} with AI`);

      const AIResponse = await this.aiService.processMessage(
        SubmissionAIService.parseArrayToText(submission.autosaveContent),
        KPS.KPS,
        KPS.KPS_COUNT,
        submission.id,
        submission.organization.id,
      );

      const secondFeedbackCheck = await this.getFeedback(
        queryRunner,
        submission,
      );

      if (secondFeedbackCheck) {
        this.logger.log(
          `PROCESS-SUBMISSION-2: Feedback already exists for submission: ${submission.id}`,
        );
        await this.setProcessed(
          queryRunner,
          submission.id,
          secondFeedbackCheck.id,
        );

        this.logger.debug(
          `Setting assignment status ${submission.assignment.id} for student ${submission.student.id} to status submitted`,
        );

        await this.updateAssignmentStatus(
          queryRunner,
          submission.assignment,
          submission.student.id,
          {
            latestFeedback: secondFeedbackCheck.id,
            submissionStatusType: {
              id: SUBMISSION_STATUS_TYPE.SUBMITTED,
            },
            assignmentOverallStatusType: {
              id: ASSIGNMENT_OVERALL_STATUS_TYPE[
                `DRAFT_${submission.submissionType.round}`
              ],
            },
          },
        );

        await queryRunner.commitTransaction();
        return;
      }

      this.logger.debug(`Saving AI feedback for submission ${submission.id}`);

      const feedback = await this.saveAiFeedback(queryRunner, submission);

      this.logger.debug(
        `Saving AI knowledge points feedback for submission ${submission.id}`,
      );

      const kpFeedback = await this.saveAiKpFeedback(
        queryRunner,
        feedback,
        AIResponse,
        allKnowledgePoints,
      );

      this.logger.log(`KP Feedback: ${JSON.stringify(kpFeedback, null, 2)}`);

      this.logger.debug(
        `Updating assignment status ${submission.assignment.id} for student ${submission.student.id} to status draft`,
      );

      await this.updateAssignmentStatus(
        queryRunner,
        submission.assignment,
        submission.student.id,
        {
          latestFeedback: feedback.id,
          assignmentOverallStatusType: {
            id: ASSIGNMENT_OVERALL_STATUS_TYPE[
              `DRAFT_${submission.submissionType.round}`
            ],
          },
        },
      );

      this.logger.debug(
        `Setting submission ${submission.id} to status processed`,
      );

      await this.setProcessed(queryRunner, submission.id, feedback.id);

      await queryRunner.commitTransaction();
    } catch (error) {
      this.logger.error(
        `Error processing submission ${submission.id}: ${error.message}`,
      );

      console.error(error.stack);

      try {
        // Only attempt rollback if transaction is active
        if (!queryRunner.isReleased && queryRunner.isTransactionActive) {
          await queryRunner.rollbackTransaction();
        }

        // Increment processing attempts counter and reset submission state
        await this.incrementProcessingAttempts(null, submission.id);
        await this.setToBeProcessed(null, submission.id);
      } catch (rollbackError) {
        this.logger.error(`Error during rollback: ${rollbackError.message}`);
      }
    } finally {
      try {
        this.logger.debug(
          `Releasing query runner for submission ${submission.id}`,
        );
        // Only release if the queryRunner is connected
        if (!queryRunner.isReleased) {
          await queryRunner.release();
        }
      } catch (releaseError) {
        this.logger.error(
          `Error releasing query runner: ${releaseError.message}`,
        );
      }
    }
  }

  async processFailedSubmission(
    queryRunner: QueryRunner,
    submission: SubmissionDto,
  ) {
    const feedback = await this.saveAiFeedback(queryRunner, submission);

    await this.updateAssignmentStatus(
      queryRunner,
      submission.assignment,
      submission.student.id,
      {
        latestFeedback: feedback.id,
        submissionStatusType: {
          id: SUBMISSION_STATUS_TYPE.SUBMITTED,
        },
        assignmentOverallStatusType: {
          id: ASSIGNMENT_OVERALL_STATUS_TYPE[
            `DRAFT_${submission.submissionType.round}`
          ],
        },
      },
    );

    await this.setProcessed(queryRunner, submission.id, feedback.id);

    this.logger.warn(`Submission ${submission.id} has failed after 5 attempts`);
  }

  async updateSubmissionContent(
    queryRunner: QueryRunner,
    submissionId: number,
    content: any,
  ) {
    await queryRunner.manager.update(
      Submission,
      { id: submissionId },
      {
        autosaveContent: content,
      },
    );
  }

  async incrementProcessingAttempts(
    queryRunner: QueryRunner,
    submissionId: number,
  ) {
    let query = undefined;

    if (!queryRunner) {
      query =
        this.submissionRepository.manager.connection.createQueryRunner(
          'master',
        );

      if (!query.isConnected) {
        await query.connect();
      }
    } else {
      query = queryRunner;
    }

    await query.manager.update(
      Submission,
      { id: submissionId },
      { processingAttempts: () => 'processingAttempts + 1' },
    );
  }

  async updateAssignmentStatus(
    queryRunner: QueryRunner,
    assignment: AssignmentDto,
    studentId: number,
    updateData: any,
  ) {
    if (assignment.assignmentStatus) {
      await queryRunner.manager.update(
        AssignmentStatus,
        {
          assignment: { id: assignment.id },
          user: { id: studentId },
        },
        {
          ...updateData,
        },
      );
    }
  }

  async setToBeProcessed(
    queryRunner: QueryRunner,
    submissionId: number,
  ): Promise<void> {
    let query = undefined;

    if (!queryRunner) {
      query =
        this.submissionRepository.manager.connection.createQueryRunner(
          'master',
        );

      if (!query.isConnected) {
        await query.connect();
      }
    } else {
      query = queryRunner;
    }

    await query.manager.update(
      Submission,
      { id: submissionId },
      {
        processing: false,
        submissionStatusType: {
          id: SUBMISSION_STATUS_TYPE.SUBMITTED,
        },
      },
    );
  }

  async setInProgress(
    queryRunner: QueryRunner,
    submissionId: number,
  ): Promise<void> {
    await queryRunner.manager.update(
      Submission,
      { id: submissionId },
      {
        processingStartedAt: new Date(),
        processing: true,
      },
    );
  }

  async setProcessed(
    queryRunner: QueryRunner,
    submissionId: number,
    feedbackId: number,
  ): Promise<void> {
    await queryRunner.manager.update(
      Submission,
      { id: submissionId },
      {
        processing: false,
        submissionStatusType: {
          id: SUBMISSION_STATUS_TYPE.FEEDBACK_RECEIVED,
        },
        beingProcessed: { id: feedbackId },
      },
    );
  }

  static parseArrayToText(textArray: any): string {
    return textArray
      .map((paragraph) => {
        if (typeof paragraph === 'string') {
          return paragraph;
        }
        if (Array.isArray(paragraph.children)) {
          return paragraph.children
            .map((child) => {
              if (typeof child === 'string') {
                return child;
              }
              return child.text || '';
            })
            .join('');
        }
        return '';
      })
      .join('\n');
  }

  static convertApiResponse(
    apiResponse: FeedbackKnowledgePointDto[],
  ): CommentData[] {
    // Filter out the items with empty feedback
    const filteredApiResponse = apiResponse.filter(
      (item) => item.feedback && item.feedback.trim() !== '',
    );

    return filteredApiResponse.map((item) => ({
      text: item.sequenceOfText,
      commentText: item.feedback,
      knowledgePoint: item.knowledgePoint.knowledgePointName,
      knowledgePointId: item.knowledgePoint.id,
      id: `comment-${item.id}`,
      score: item.grade,
    }));
  }

  static prepareContentForEditor(
    content: any,
    comments: CommentData[],
  ): SlateNode[] {
    const newContent = JSON.parse(JSON.stringify(content)) as SlateNode[];

    // Sort comments from longest to shortest
    const sortedComments = comments.sort(
      (a, b) => b.text.length - a.text.length,
    );

    function findAndAddComment(
      nodes: (SlateNode | TextNode)[],
      comment: CommentData,
      parentNode: SlateNode | null = null,
    ): (SlateNode | TextNode)[] {
      const result: (SlateNode | TextNode)[] = [];
      let remainingText = comment.text;
      let commentNode: SlateNode | null = null;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        if ('text' in node) {
          const index = node.text.indexOf(remainingText);
          if (index !== -1) {
            // Split the text into before, matched, and after parts
            const beforeText = node.text.slice(0, index);
            const afterText = node.text.slice(index + remainingText.length);

            if (beforeText) result.push({ ...node, text: beforeText });

            // Create a new comment node if not already created
            if (!commentNode) {
              commentNode = {
                type: 'comment',
                commentText: comment.commentText,
                knowledgePoint: comment.knowledgePoint,
                knowledgePointId: comment.knowledgePointId,
                children: [],
                id: comment.id,
                score: comment.score,
              };
            }
            // Add the matched text into the comment's children
            commentNode.children.push({ ...node, text: remainingText });

            result.push(commentNode);

            // Add the remaining text (if any) back as a regular node
            if (afterText) result.push({ ...node, text: afterText });

            // Process the remaining nodes and stop here
            result.push(...nodes.slice(i + 1));
            return result;
          } else {
            // Check for partial match (for nested comments)
            let matchStart = -1;
            let matchLength = 0;
            for (let j = 0; j < node.text.length; j++) {
              if (node.text[j] === remainingText[matchLength]) {
                if (matchStart === -1) matchStart = j;
                matchLength++;
                if (matchLength === remainingText.length) break;
              } else {
                matchStart = -1;
                matchLength = 0;
              }
            }

            if (matchLength > 0) {
              const beforeText = node.text.slice(0, matchStart);
              const matchedText = node.text.slice(
                matchStart,
                matchStart + matchLength,
              );
              const afterText = node.text.slice(matchStart + matchLength);

              if (beforeText) result.push({ ...node, text: beforeText });

              if (!commentNode) {
                commentNode = {
                  type: 'comment',
                  commentText: comment.commentText,
                  knowledgePoint: comment.knowledgePoint,
                  knowledgePointId: comment.knowledgePointId,
                  children: [],
                  id: comment.id,
                  score: comment.score,
                };
              }
              commentNode.children.push({ ...node, text: matchedText });

              if (matchLength === remainingText.length) {
                if (parentNode) {
                  parentNode.children.push(commentNode);
                } else {
                  result.push(commentNode);
                }
                commentNode = null;
                if (afterText) result.push({ ...node, text: afterText });

                result.push(...nodes.slice(i + 1));
                return result;
              } else {
                remainingText = remainingText.slice(matchLength);
                if (afterText) result.push({ ...node, text: afterText });
              }
            } else {
              result.push(node);
            }
          }
        } else if ('children' in node) {
          const processedChildren = findAndAddComment(
            node.children,
            { ...comment, text: remainingText },
            commentNode || node,
          );
          if (
            processedChildren.some(
              (child) => 'type' in child && child.type === 'comment',
            )
          ) {
            result.push({ ...node, children: processedChildren });
            result.push(...nodes.slice(i + 1));
            return result;
          } else {
            result.push(node);
          }
        } else {
          result.push(node);
        }
      }
      return result;
    }

    sortedComments.forEach((comment) => {
      newContent.forEach((node, index) => {
        newContent[index] = {
          ...node,
          children: findAndAddComment(node.children, comment),
        };
      });
    });

    return SubmissionAIService.cleanupContent(newContent) || newContent;
  }

  static cleanupContent(content: any) {
    content.forEach((node, index) => {
      if (node.children.length === 0) {
        content.splice(index, 1);
      }
    });

    return content;
  }
}
