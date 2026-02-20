import { Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import { endOfDay, startOfDay } from 'date-fns';
import { SUBMISSION_STATUS_TYPE } from 'src/assignments/constants/submission-status-type.constant';
import { SUBMISSION_TYPE_USAGE_TYPE } from 'src/assignments/constants/submission-type-usage-type.constant';
import { SUBMISSION_TYPE } from 'src/assignments/constants/submission-type.constant';
import { AssignmentStatus } from 'src/assignments/entities/assignment-status.entity';
import { FeedbackGrade } from 'src/assignments/entities/feedback-grade.entity';
import { FeedbackKnowledgePoint } from 'src/assignments/entities/feedback-knowledge-point.entity';
import { Submission } from 'src/assignments/entities/submission.entity';
import { SubmissionAIService } from 'src/assignments/services/submission/submission-ai.service';
import { ClassTopic } from 'src/classes/entities/class-topic.entity';
import { STATISTIC_TREND_ITEM_CODE } from 'src/statistics/constants/statistic-trend-item.constant';
import { MatrixService } from 'src/statistics/services/matrix/matrix.service';
import { StatisticTrendService } from 'src/statistics/services/statistic-trend/statistic-trend.service';
import { StatisticsService } from 'src/statistics/statistics.service';
import { UserDto } from 'src/user/dto/user.dto';
import { Repository } from 'typeorm';

export class AssignmentStatusListener {
  private readonly logger = new Logger('STATISTICS');

  constructor(
    @InjectRepository(AssignmentStatus)
    private readonly assignmentStatusRepository: Repository<AssignmentStatus>,
    @InjectRepository(FeedbackKnowledgePoint)
    private readonly feedbackKnowledgePointRepository: Repository<FeedbackKnowledgePoint>,
    @InjectRepository(Submission)
    private readonly submissionRepository: Repository<Submission>,
    @InjectRepository(FeedbackGrade)
    private readonly feedbackGradeRepository: Repository<FeedbackGrade>,
    private readonly statisticTrendService: StatisticTrendService,
    private readonly statisticService: StatisticsService,
    private readonly matrixService: MatrixService,
  ) {}

  private async getAssignmentStatus(assignmentStatus: AssignmentStatus) {
    return await this.assignmentStatusRepository
      .createQueryBuilder('status')
      .where('status.id = :id', { id: assignmentStatus.id })
      .innerJoinAndSelect('status.latestSubmission', 'submission')
      .innerJoinAndSelect('submission.student', 'submissionStudent')
      //latest feedback does not exists during first student submission
      .leftJoinAndSelect('status.latestFeedback', 'feedback')
      .leftJoinAndSelect('feedback.student', 'feedbackStudent')
      .innerJoinAndSelect('status.assignment', 'assignment')
      .innerJoinAndSelect('assignment.classTopic', 'classTopic')
      .innerJoinAndSelect('classTopic.organization', 'organization')
      .getOne();
  }

  private async getFeedbacksKnowledgePoints(
    user: UserDto,
    classTopic: ClassTopic,
  ) {
    return await this.feedbackKnowledgePointRepository
      .createQueryBuilder('fkp')
      .innerJoinAndSelect('fkp.knowledgePoint', 'knowledgePoint')
      .innerJoinAndSelect('fkp.submission', 'submission')
      .innerJoinAndSelect('submission.assignment', 'assignment')
      .innerJoinAndSelect('submission.submissionStatusType', 'statusType')
      .select([
        'AVG(fkp.grade) as "grade"',
        'json_build_object(\'id\', knowledgePoint.id) as "knowledgePoint"',
      ])
      .where('assignment.classTopicId = :classTopicId', {
        classTopicId: classTopic.id,
      })
      .andWhere('submission.studentId = :studentId', {
        studentId: user.id,
      })
      .andWhere('submission.submissionAt BETWEEN :dateFrom AND :dateTo', {
        dateFrom: startOfDay(new Date()),
        dateTo: endOfDay(new Date()),
      })
      .andWhere('statusType.id = :statusTypeCode', {
        statusTypeCode: SUBMISSION_STATUS_TYPE.SUBMITTED,
      })
      .groupBy('knowledgePoint.id')
      .getRawMany();
  }

  private async getFeedbacksGrade(user: UserDto, classTopic: ClassTopic) {
    return await this.feedbackGradeRepository
      .createQueryBuilder('feedbackGrade')
      .innerJoinAndSelect('feedbackGrade.rubricType', 'rubricType')
      .innerJoinAndSelect('feedbackGrade.submission', 'submission')
      .innerJoinAndSelect('submission.assignment', 'assignment')
      .innerJoinAndSelect('submission.submissionStatusType', 'statusType')
      .select([
        'AVG(feedbackGrade.grade) as "grade"',
        'AVG(rubricType.maxGrade) as "maxGrade"',
      ])
      .where('rubricType.totalGrade = true')
      .andWhere('assignment.classTopicId = :classTopicId', {
        classTopicId: classTopic.id,
      })
      .andWhere('submission.studentId = :studentId', {
        studentId: user.id,
      })
      .andWhere('submission.submissionAt BETWEEN :dateFrom AND :dateTo', {
        dateFrom: startOfDay(new Date()),
        dateTo: endOfDay(new Date()),
      })
      .andWhere('statusType.id = :statusTypeCode', {
        statusTypeCode: SUBMISSION_STATUS_TYPE.SUBMITTED,
      })
      .getRawOne();
  }

  private async getFeedbacksKnowledgePointsImprovementCount(
    user: UserDto,
    classTopic: ClassTopic,
  ): Promise<number> {
    const feedbacks = await this.submissionRepository
      .createQueryBuilder('submission')
      .innerJoinAndSelect('submission.assignment', 'assignment')
      .innerJoinAndSelect('submission.submissionType', 'submissionType')
      .innerJoinAndSelect('submissionType.submissionTypeUsageType', 'usageType')
      .innerJoinAndSelect('submission.submissionStatusType', 'statusType')
      .where('submission.studentId = :studentId', {
        studentId: user.id,
      })
      .andWhere('assignment.classTopicId = :classTopicId', {
        classTopicId: classTopic.id,
      })
      .andWhere('usageType.id = :usageTypeCode', {
        usageTypeCode: SUBMISSION_TYPE_USAGE_TYPE.FEEDBACK,
      })
      .andWhere('submissionType.round != 1')
      .andWhere('submission.submissionAt BETWEEN :dateFrom AND :dateTo', {
        dateFrom: startOfDay(new Date()),
        dateTo: endOfDay(new Date()),
      })
      .andWhere('statusType.id = :statusTypeCode', {
        statusTypeCode: SUBMISSION_STATUS_TYPE.SUBMITTED,
      })
      .getMany();

    const improvements = [];

    for (const feedback of feedbacks) {
      const previousFeedback = await this.submissionRepository
        .createQueryBuilder('submission')
        .innerJoinAndSelect('submission.assignment', 'assignment')
        .innerJoinAndSelect('submission.submissionType', 'submissionType')
        .innerJoinAndSelect(
          'submissionType.submissionTypeUsageType',
          'usageType',
        )
        .where('submission.studentId = :studentId', {
          studentId: user.id,
        })
        .andWhere('assignment.classTopicId = :classTopicId', {
          classTopicId: classTopic.id,
        })
        .andWhere('assignment.id = :assignmentId', {
          assignmentId: feedback.assignment.id,
        })
        .andWhere('usageType.id = :usageTypeCode', {
          usageTypeCode: SUBMISSION_TYPE_USAGE_TYPE.FEEDBACK,
        })
        .andWhere('submissionType.round = :submissionRound', {
          submissionRound: feedback.submissionType.round - 1,
        })
        .getOne();

      if (!previousFeedback) {
        continue;
      }

      const feedbackKnowledgePoints =
        await this.feedbackKnowledgePointRepository
          .createQueryBuilder('fkp')
          .innerJoinAndSelect('fkp.knowledgePoint', 'knowledgePoint')
          .where('fkp.submissionId = :submissionId', {
            submissionId: feedback.id,
          })
          .getMany();

      const previousFeedbackKnowledgePoints =
        await this.feedbackKnowledgePointRepository
          .createQueryBuilder('fkp')
          .innerJoinAndSelect('fkp.knowledgePoint', 'knowledgePoint')
          .where('fkp.submissionId = :submissionId', {
            submissionId: previousFeedback.id,
          })
          .getMany();

      const knowledgePointsImprovement = feedbackKnowledgePoints.map(
        (knowledgePoint) => {
          const previousKnowledgePoint = previousFeedbackKnowledgePoints.find(
            (previousKnowledgePoint) =>
              previousKnowledgePoint.knowledgePoint.id ===
              knowledgePoint.knowledgePoint.id,
          );

          return knowledgePoint.grade > previousKnowledgePoint?.grade;
        },
      );

      improvements.push(knowledgePointsImprovement.filter(Boolean).length);
    }

    return improvements.reduce((sum, a) => sum + a, 0);
  }

  public async getFeedbacksRevisedCount(user: UserDto, classTopic: ClassTopic) {
    const draftsCount = await this.submissionRepository
      .createQueryBuilder('submission')
      .innerJoinAndSelect('submission.assignment', 'assignment')
      .innerJoinAndSelect('submission.submissionType', 'submissionType')
      .innerJoinAndSelect('submissionType.submissionTypeUsageType', 'usageType')
      .innerJoinAndSelect('submission.submissionStatusType', 'statusType')
      .where('submission.studentId = :studentId', {
        studentId: user.id,
      })
      .andWhere('assignment.classTopicId = :classTopicId', {
        classTopicId: classTopic.id,
      })
      .andWhere('usageType.id = :usageTypeCode', {
        usageTypeCode: SUBMISSION_TYPE_USAGE_TYPE.DRAFT,
      })
      .andWhere('submissionType.id != :submissionTypeCode', {
        submissionTypeCode: SUBMISSION_TYPE.DRAFT_1,
      })
      .andWhere('submission.submissionAt BETWEEN :dateFrom AND :dateTo', {
        dateFrom: startOfDay(new Date()),
        dateTo: endOfDay(new Date()),
      })
      .andWhere('statusType.id = :statusTypeCode', {
        statusTypeCode: SUBMISSION_STATUS_TYPE.SUBMITTED,
      })
      .getCount();

    const awaitingFeedbackCount = await this.submissionRepository
      .createQueryBuilder('submission')
      .innerJoinAndSelect('submission.assignment', 'assignment')
      .innerJoinAndSelect('submission.submissionType', 'submissionType')
      .innerJoinAndSelect('submissionType.submissionTypeUsageType', 'usageType')
      .where('submission.studentId = :studentId', {
        studentId: user.id,
      })
      .andWhere('assignment.classTopicId = :classTopicId', {
        classTopicId: classTopic.id,
      })
      .andWhere('usageType.id = :usageTypeCode', {
        usageTypeCode: SUBMISSION_TYPE_USAGE_TYPE.DRAFT,
      })
      .leftJoinAndMapOne(
        'assignment.assignmentStatus',
        AssignmentStatus,
        'assignmentStatus',
        'assignmentStatus.assignment = submission.assignment',
      )
      .leftJoinAndMapOne(
        'assignmentStatus.latestFeedback',
        Submission,
        'latestFeedback',
        'latestFeedback.id = assignmentStatus.latestFeedbackId',
      )
      .leftJoinAndSelect(
        'latestFeedback.submissionType',
        'latestFeedbackSubmissionType',
      )
      .leftJoinAndSelect(
        'latestFeedbackSubmissionType.submissionTypeUsageType',
        'latestFeedbackSubmissionTypeUsageType',
      )
      .andWhere('latestFeedbackSubmissionType.round = submissionType.round + 1')
      .getCount();

    const result = (draftsCount * 100) / (draftsCount + awaitingFeedbackCount);

    return isNaN(result) ? 100 : Math.round(result);
  }

  public async getAssignmentCompletedOnTimePercentage(
    user: UserDto,
    classTopic: ClassTopic,
  ) {
    const draftsCount = await this.submissionRepository
      .createQueryBuilder('submission')
      .innerJoinAndSelect('submission.assignment', 'assignment')
      .innerJoinAndSelect('submission.submissionType', 'submissionType')
      .innerJoinAndSelect('submissionType.submissionTypeUsageType', 'usageType')
      .innerJoinAndSelect('submission.submissionStatusType', 'statusType')
      .where('submission.studentId = :studentId', {
        studentId: user.id,
      })
      .andWhere('assignment.classTopicId = :classTopicId', {
        classTopicId: classTopic.id,
      })
      .andWhere('usageType.id = :usageTypeCode', {
        usageTypeCode: SUBMISSION_TYPE_USAGE_TYPE.DRAFT,
      })
      .andWhere('submissionType.id != :submissionTypeCode', {
        submissionTypeCode: SUBMISSION_TYPE.DRAFT_1,
      })
      .andWhere('submission.submissionAt BETWEEN :dateFrom AND :dateTo', {
        dateFrom: startOfDay(new Date()),
        dateTo: endOfDay(new Date()),
      })
      .andWhere('statusType.id = :statusTypeCode', {
        statusTypeCode: SUBMISSION_STATUS_TYPE.SUBMITTED,
      })
      .getCount();

    const lateFeedbackCount = await this.submissionRepository
      .createQueryBuilder('submission')
      .innerJoinAndSelect('submission.assignment', 'assignment')
      .innerJoinAndSelect('submission.submissionType', 'submissionType')
      .innerJoinAndSelect('submissionType.submissionTypeUsageType', 'usageType')
      .where('submission.studentId = :studentId', {
        studentId: user.id,
      })
      .andWhere('assignment.classTopicId = :classTopicId', {
        classTopicId: classTopic.id,
      })
      .andWhere('usageType.id = :usageTypeCode', {
        usageTypeCode: SUBMISSION_TYPE_USAGE_TYPE.DRAFT,
      })
      .leftJoinAndMapOne(
        'assignment.assignmentStatus',
        AssignmentStatus,
        'assignmentStatus',
        'assignmentStatus.assignment = submission.assignment',
      )
      .leftJoinAndMapOne(
        'assignmentStatus.latestFeedback',
        Submission,
        'latestFeedback',
        'latestFeedback.id = assignmentStatus.latestFeedbackId',
      )
      .leftJoinAndSelect(
        'latestFeedback.submissionType',
        'latestFeedbackSubmissionType',
      )
      .leftJoinAndSelect(
        'latestFeedbackSubmissionType.submissionTypeUsageType',
        'latestFeedbackSubmissionTypeUsageType',
      )
      .andWhere('latestFeedbackSubmissionType.round = submissionType.round + 1')
      .andWhere('latestFeedback.feedbackDue > :now', { now: new Date() })
      .getCount();

    const result = (draftsCount * 100) / (draftsCount + lateFeedbackCount);

    return isNaN(result) ? 100 : Math.round(result);
  }

  @OnEvent('assignment-status.latest-submission')
  async handleAssignmentSubmissionUpdate(assignmentStatus: AssignmentStatus) {
    this.logger.log('Handling assignment student submission update');

    assignmentStatus = await this.getAssignmentStatus(assignmentStatus);

    // Check if this is a worksheet or video assignment
    const assignmentTypeId = assignmentStatus.assignment.assignmentType?.id;
    const isWorksheet = assignmentTypeId === 2; // ASSIGNMENT_TYPE.WORKSHEET
    const isVideo = assignmentTypeId === 4; // ASSIGNMENT_TYPE.VIDEO

    // For worksheets and videos, check if autosaveContent exists and is not empty
    // If autosaveContent is null/empty, it means it's an uploaded worksheet/recording
    // and we should not count words for it (LA-925)
    const autosaveContent =
      assignmentStatus.latestSubmission.autosaveContent || [];
    const hasContent =
      Array.isArray(autosaveContent) && autosaveContent.length > 0;

    // Skip word counting for uploaded worksheets and recordings (no autosaveContent)
    if ((isWorksheet || isVideo) && !hasContent) {
      this.logger.log(
        `Skipping word count for ${isWorksheet ? 'worksheet' : 'video'} assignment (uploaded, no autosaveContent)`,
      );
      return;
    }

    // Update word written trend
    const content = SubmissionAIService.parseArrayToText(autosaveContent);
    const wordCount = content.split(/\s+/).filter(Boolean).length;

    try {
      await this.statisticTrendService.createOrUpdateTrend(
        assignmentStatus.latestSubmission.student,
        assignmentStatus.assignment.classTopic.organization,
        assignmentStatus.assignment.classTopic,
        STATISTIC_TREND_ITEM_CODE.WORD_WRITTEN,
        wordCount,
      );
    } catch (error) {
      this.logger.error(`Error updating word written trend: ${error}`);
    }

    try {
      // Update time spent trend
      await this.statisticTrendService.createOrUpdateTrend(
        assignmentStatus.latestSubmission.student,
        assignmentStatus.assignment.classTopic.organization,
        assignmentStatus.assignment.classTopic,
        STATISTIC_TREND_ITEM_CODE.TIME_SPENT,
        Math.round(wordCount / 40), // 40 words per minute
      );
    } catch (error) {
      this.logger.error(`Error updating time spent trend: ${error}`);
    }

    try {
      // Update feedback revised trend
      await this.statisticTrendService.createOrUpdateTrend(
        assignmentStatus.latestSubmission.student,
        assignmentStatus.assignment.classTopic.organization,
        assignmentStatus.assignment.classTopic,
        STATISTIC_TREND_ITEM_CODE.FEEDBACK_REVISED,
        await this.getFeedbacksRevisedCount(
          assignmentStatus.latestSubmission.student,
          assignmentStatus.assignment.classTopic,
        ),
        'SET',
      );
    } catch (error) {
      this.logger.error(`Error updating feedback revised trend: ${error}`);
    }

    try {
      // Update assignments completed on time trend
      await this.statisticTrendService.createOrUpdateTrend(
        assignmentStatus.latestSubmission.student,
        assignmentStatus.assignment.classTopic.organization,
        assignmentStatus.assignment.classTopic,
        STATISTIC_TREND_ITEM_CODE.ASSIGNMENTS_COMPLETED_ON_TIME,
        await this.getAssignmentCompletedOnTimePercentage(
          assignmentStatus.latestSubmission.student,
          assignmentStatus.assignment.classTopic,
        ),
        'SET',
      );
    } catch (error) {
      this.logger.error(
        `Error updating assignments completed on time trend: ${error}`,
      );
    }

    try {
      // Update aggregated statistics
      await this.statisticService.updateAggregatedStatisticsCache(
        assignmentStatus.latestSubmission.student,
        assignmentStatus.assignment.classTopic.organization,
        assignmentStatus.assignment.classTopic,
      );
    } catch (error) {
      this.logger.error(`Error updating aggregated statistics: ${error}`);
    }
  }

  @OnEvent('assignment-status.latest-feedback')
  async handleAssignmentFeedbackUpdate(assignmentStatus: AssignmentStatus) {
    this.logger.log('Handling assignment coach feedback update');

    assignmentStatus = await this.getAssignmentStatus(assignmentStatus);

    // Check if latestFeedback exists and has required relations
    if (
      !assignmentStatus.latestFeedback ||
      !assignmentStatus.latestFeedback.student
    ) {
      this.logger.warn(
        'Latest feedback or student not found, skipping statistics update',
      );
      return;
    }

    // Additional null checks for required relations
    if (
      !assignmentStatus.assignment ||
      !assignmentStatus.assignment.classTopic ||
      !assignmentStatus.assignment.classTopic.organization
    ) {
      this.logger.warn(
        'Assignment, classTopic, or organization not found, skipping statistics update',
      );
      return;
    }

    try {
      // Update articles published trend if the feedback is published
      if (
        assignmentStatus.latestFeedback?.student?.id &&
        assignmentStatus.assignment?.classTopic?.organization?.id
      ) {
        await this.statisticTrendService.createOrUpdateTrend(
          assignmentStatus.latestFeedback.student,
          assignmentStatus.assignment.classTopic.organization,
          assignmentStatus.assignment.classTopic,
          STATISTIC_TREND_ITEM_CODE.ARTICLES_PUBLISHED,
          assignmentStatus.latestFeedback.readyToBePublished ? 1 : 0,
        );
      }
    } catch (error) {
      this.logger.error(`Error updating articles published trend: ${error}`);
    }

    try {
      // Update articles completed trend if the feedback is completed
      if (
        assignmentStatus.latestFeedback?.student?.id &&
        assignmentStatus.assignment?.classTopic?.organization?.id
      ) {
        await this.statisticTrendService.createOrUpdateTrend(
          assignmentStatus.latestFeedback.student,
          assignmentStatus.assignment.classTopic.organization,
          assignmentStatus.assignment.classTopic,
          STATISTIC_TREND_ITEM_CODE.NUMBER_ASSIGNMENTS,
          assignmentStatus.latestFeedback.feedbackComplete ? 1 : 0,
        );
      }
    } catch (error) {
      this.logger.error(`Error updating articles completed trend: ${error}`);
    }

    try {
      // Update average grade trend
      if (
        assignmentStatus.latestFeedback?.student?.id &&
        assignmentStatus.assignment?.classTopic?.organization?.id
      ) {
        const feedbackGrade = await this.getFeedbacksGrade(
          assignmentStatus.latestFeedback.student,
          assignmentStatus.assignment.classTopic,
        );

        const result = (feedbackGrade.grade * 100) / feedbackGrade.maxGrade;

        await this.statisticTrendService.createOrUpdateTrend(
          assignmentStatus.latestFeedback.student,
          assignmentStatus.assignment.classTopic.organization,
          assignmentStatus.assignment.classTopic,
          STATISTIC_TREND_ITEM_CODE.AVERAGE_GRADE,
          isNaN(result) ? 100 : Math.round(result),
          'SET',
        );
      }
    } catch (error) {
      this.logger.error(`Error updating average grade trend: ${error}`);
    }

    try {
      // Update improved skills trend
      if (
        assignmentStatus.latestFeedback?.student?.id &&
        assignmentStatus.assignment?.classTopic?.organization?.id
      ) {
        await this.statisticTrendService.createOrUpdateTrend(
          assignmentStatus.latestFeedback.student,
          assignmentStatus.assignment.classTopic.organization,
          assignmentStatus.assignment.classTopic,
          STATISTIC_TREND_ITEM_CODE.SKILL_IMPROVEMENT,
          await this.getFeedbacksKnowledgePointsImprovementCount(
            assignmentStatus.latestFeedback.student,
            assignmentStatus.assignment.classTopic,
          ),
          'SET',
        );
      }
    } catch (error) {
      this.logger.error(`Error updating improved skills trend: ${error}`);
    }

    try {
      // Update aggregated statistics
      if (
        assignmentStatus.latestFeedback?.student?.id &&
        assignmentStatus.assignment?.classTopic?.organization?.id
      ) {
        await this.statisticService.updateAggregatedStatisticsCache(
          assignmentStatus.latestFeedback.student,
          assignmentStatus.assignment.classTopic.organization,
          assignmentStatus.assignment.classTopic,
        );
      }
    } catch (error) {
      this.logger.error(`Error updating aggregated statistics: ${error}`);
    }

    try {
      // Update matrix data
      if (
        assignmentStatus.latestFeedback?.student?.id &&
        assignmentStatus.assignment?.classTopic?.organization?.id
      ) {
        const feedbackKnowledgePoints = await this.getFeedbacksKnowledgePoints(
          assignmentStatus.latestFeedback.student,
          assignmentStatus.assignment.classTopic,
        );

        for (const feedbackKnowledgePoint of feedbackKnowledgePoints) {
          await this.matrixService.createOrUpdateMatrix(
            assignmentStatus.assignment.classTopic.organization,
            assignmentStatus.latestFeedback.student,
            assignmentStatus.assignment.classTopic,
            feedbackKnowledgePoint.knowledgePoint,
            Math.round((feedbackKnowledgePoint.grade * 100) / 10),
          );
        }
      }
    } catch (error) {
      this.logger.error(`Error updating matrix data: ${error}`);
    }
  }
}
