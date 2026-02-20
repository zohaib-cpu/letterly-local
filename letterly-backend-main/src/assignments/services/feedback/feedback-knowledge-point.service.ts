import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { In, QueryRunner, Repository } from 'typeorm';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { FEEDBACK_KNOWLEDGE_POINT_SOURCE } from '../../constants/feedback-knowledge-point-source.constant';
import { FEEDBACK_TYPE } from '../../constants/feedback-type.constant';
import { AssignmentDto } from '../../dto/assignment/assignment.dto';
import { FeedbackKnowledgePointDto } from '../../dto/feedback/feedback-knowledge-point.dto';
import { UpsertFeedbackKnowledgePointDto } from '../../dto/feedback/upsert-feedback-knowledge-point.dto';
import { SubmissionDto } from '../../dto/submission/submission.dto';
import { FeedbackKnowledgePoint } from '../../entities/feedback-knowledge-point.entity';

@Injectable()
export class FeedbackKnowledgePointService {
  constructor(
    private readonly languageContext: LanguageContext,
    @InjectRepository(FeedbackKnowledgePoint)
    private readonly feedbackKnowledgePointRepository: Repository<FeedbackKnowledgePoint>,
  ) {}

  private async cleanUpMany(
    queryRunner: QueryRunner,
    submission: SubmissionDto,
  ) {
    await queryRunner.manager.delete(FeedbackKnowledgePoint, {
      submission: { id: submission.id },
    });
  }

  async upsertMany(
    queryRunner: QueryRunner,
    assignment: AssignmentDto,
    submission: SubmissionDto,
    upsertFeedbackKnowledgePoints: UpsertFeedbackKnowledgePointDto[],
    feedbackKnowledgePointSource: number = FEEDBACK_KNOWLEDGE_POINT_SOURCE.COACH,
  ): Promise<FeedbackKnowledgePointDto[]> {
    if (submission.closed) {
      throw new BadRequestException(
        'The submission is no longer open for modifications.',
      );
    }

    // Clean up existing feedback knowledge points for this submission
    await this.cleanUpMany(queryRunner, submission);

    // Create all feedback knowledge points
    const feedbackKnowledgePoints = upsertFeedbackKnowledgePoints.map(
      (upsertFeedbackKnowledgePoint) => {
        const feedbackType =
          upsertFeedbackKnowledgePoint.grade > 5
            ? FEEDBACK_TYPE.STRENGTH
            : FEEDBACK_TYPE.WEAKNESS;

        const feedbackKnowledgePoint = new FeedbackKnowledgePoint();
        Object.assign(feedbackKnowledgePoint, {
          ...upsertFeedbackKnowledgePoint,
          assignment: { id: assignment.id },
          knowledgePoint: {
            id: upsertFeedbackKnowledgePoint.knowledgePoint,
          },
          submission: { id: submission.id },
          feedbackType: {
            id: feedbackType,
          },
          feedbackKnowledgePointSource: {
            id: upsertFeedbackKnowledgePoint.feedbackKnowledgePointSource
              ? upsertFeedbackKnowledgePoint.feedbackKnowledgePointSource
              : feedbackKnowledgePointSource,
          },
        });

        return feedbackKnowledgePoint;
      },
    );

    // Save all entities using queryRunner.manager to ensure transaction consistency
    const savedEntities = await queryRunner.manager.save(
      FeedbackKnowledgePoint,
      feedbackKnowledgePoints,
    );

    // Load all saved entities with relations using queryRunner.manager
    const savedIds = savedEntities.map((entity) => entity.id);
    const loadedEntities = await queryRunner.manager.find(
      FeedbackKnowledgePoint,
      {
        where: { id: In(savedIds) },
        relations: [
          'knowledgePoint',
          'feedbackType',
          'feedbackKnowledgePointSource',
          'submission',
        ],
      },
    );

    return plainToInstance(FeedbackKnowledgePointDto, loadedEntities, {
      excludeExtraneousValues: true,
    });
  }

  async findOne(
    organization: OrganizationDto,
    assignment: AssignmentDto,
    submission: SubmissionDto,
    id: number,
  ): Promise<FeedbackKnowledgePointDto> {
    const feedbackKnowledgePoint =
      await this.feedbackKnowledgePointRepository.findOne({
        where: {
          id,
          assignment: { id: assignment.id },
          submission: { id: submission.id },
        },
        relations: {
          assignment: true,
          knowledgePoint: {
            knowledgePointClassification: true,
          },
          submission: true,
          feedbackType: true,
        },
      });

    if (!feedbackKnowledgePoint) {
      throw new NotFoundException(
        `Feedback Knowledge Point with ID "${id}" not found`,
      );
    }

    return plainToInstance(FeedbackKnowledgePointDto, feedbackKnowledgePoint, {
      excludeExtraneousValues: true,
    });
  }

  async findAllBySubmission(
    submissionId: number,
  ): Promise<FeedbackKnowledgePointDto[]> {
    const queryBuilder =
      this.feedbackKnowledgePointRepository.createQueryBuilder(
        'feedbackKnowledgePoint',
      );

    queryBuilder.where('feedbackKnowledgePoint.submissionId = :submissionId', {
      submissionId,
    });

    queryBuilder.innerJoinAndSelect(
      'feedbackKnowledgePoint.knowledgePoint',
      'knowledgePoint',
    );

    // Add knowledge point classification join for complete knowledge point data
    queryBuilder.innerJoinAndSelect(
      'knowledgePoint.knowledgePointClassification',
      'knowledgePointClassification',
    );

    queryBuilder.innerJoinAndSelect(
      'feedbackKnowledgePoint.assignment',
      'assignment',
    );

    queryBuilder.innerJoinAndSelect(
      'feedbackKnowledgePoint.feedbackType',
      'feedbackType',
    );

    queryBuilder.innerJoinAndSelect(
      'feedbackKnowledgePoint.submission',
      'submission',
    );

    // Join feedback knowledge point source
    queryBuilder.leftJoinAndSelect(
      'feedbackKnowledgePoint.feedbackKnowledgePointSource',
      'feedbackKnowledgePointSource',
    );

    const { entities } = await queryBuilder.getRawAndEntities();

    return plainToInstance(FeedbackKnowledgePointDto, entities, {
      excludeExtraneousValues: true,
    });
  }

  async findAllManualBySubmission(
    submissionId: number,
  ): Promise<FeedbackKnowledgePointDto[]> {
    const queryBuilder =
      this.feedbackKnowledgePointRepository.createQueryBuilder(
        'feedbackKnowledgePoint',
      );

    queryBuilder.where('feedbackKnowledgePoint.submissionId = :submissionId', {
      submissionId,
    });

    queryBuilder.andWhere(
      'feedbackKnowledgePoint.feedbackKnowledgePointSource.id != :aiSource',
      {
        aiSource: FEEDBACK_KNOWLEDGE_POINT_SOURCE.AI,
      },
    );

    queryBuilder.innerJoinAndSelect(
      'feedbackKnowledgePoint.knowledgePoint',
      'knowledgePoint',
    );

    // Add knowledge point classification join for complete knowledge point data
    queryBuilder.innerJoinAndSelect(
      'knowledgePoint.knowledgePointClassification',
      'knowledgePointClassification',
    );

    queryBuilder.innerJoinAndSelect(
      'feedbackKnowledgePoint.assignment',
      'assignment',
    );

    queryBuilder.innerJoinAndSelect(
      'feedbackKnowledgePoint.feedbackType',
      'feedbackType',
    );

    queryBuilder.innerJoinAndSelect(
      'feedbackKnowledgePoint.submission',
      'submission',
    );

    // Join feedback knowledge point source
    queryBuilder.leftJoinAndSelect(
      'feedbackKnowledgePoint.feedbackKnowledgePointSource',
      'feedbackKnowledgePointSource',
    );

    const { entities } = await queryBuilder.getRawAndEntities();

    return plainToInstance(FeedbackKnowledgePointDto, entities, {
      excludeExtraneousValues: true,
    });
  }
}
