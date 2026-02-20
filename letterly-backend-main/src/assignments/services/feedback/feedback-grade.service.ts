import { BadRequestException, Injectable } from '@nestjs/common';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { plainToInstance } from 'class-transformer';
import { QueryRunner, Repository } from 'typeorm';
import { FeedbackGradeDto } from '../../dto/feedback/feedback-grade.dto';
import { FeedbackGrade } from '../../entities/feedback-grade.entity';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { SubmissionDto } from '../../dto/submission/submission.dto';
import { UpsertFeedbackGradeDto } from '../../dto/feedback/upsert-feedback-grade.dto';

@Injectable()
export class FeedbackGradeService {
  constructor(
    private readonly languageContext: LanguageContext,
    @InjectRepository(FeedbackGrade)
    private readonly feedbackGradeRepository: Repository<FeedbackGrade>,
  ) {}

  async findAllBySubmission(submissionId: number): Promise<FeedbackGradeDto[]> {
    const queryBuilder =
      this.feedbackGradeRepository.createQueryBuilder('feedbackGrade');

    queryBuilder.where('feedbackGrade.submissionId = :submissionId', {
      submissionId,
    });

    queryBuilder.innerJoinAndSelect('feedbackGrade.rubricType', 'rubricType');

    const { entities } = await queryBuilder.getRawAndEntities();

    return plainToInstance(FeedbackGradeDto, entities, {
      excludeExtraneousValues: true,
    });
  }

  private async cleanUpMany(
    queryRunner: QueryRunner,
    organization: OrganizationDto,
    submission: SubmissionDto,
  ) {
    await queryRunner.manager.delete(FeedbackGrade, {
      submission: { id: submission.id },
      organization: { id: organization.id },
    });
  }

  async upsertMany(
    queryRunner: QueryRunner,
    organization: OrganizationDto,
    submission: SubmissionDto,
    upsertFeedbackGrades: UpsertFeedbackGradeDto[],
  ): Promise<FeedbackGradeDto[]> {
    if (submission.closed) {
      throw new BadRequestException(
        'The submission is no longer open for modifications.',
      );
    }

    // Clean up existing feedback grades for this submission
    await this.cleanUpMany(queryRunner, organization, submission);

    // Create new feedback grades
    const savedEntities = await Promise.all(
      upsertFeedbackGrades.map(async (upsertFeedbackGrade) => {
        const feedbackGrade = new FeedbackGrade();

        Object.assign(feedbackGrade, {
          ...upsertFeedbackGrade,
          organization: { id: organization.id },
          rubricType: { id: upsertFeedbackGrade.rubricType },
          submission: { id: submission.id },
        });

        const saved = await queryRunner.manager.save(
          FeedbackGrade,
          feedbackGrade,
        );

        // Fetch the complete entity with relations
        return await queryRunner.manager.findOne(FeedbackGrade, {
          where: { id: saved.id },
          relations: ['rubricType'],
        });
      }),
    );

    // Transform and return the saved entities
    return plainToInstance(FeedbackGradeDto, savedEntities, {
      excludeExtraneousValues: true,
    });
  }
}
