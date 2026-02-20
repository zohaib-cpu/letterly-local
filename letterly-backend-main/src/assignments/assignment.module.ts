import { forwardRef, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AIModule } from '../ai/ai.module';
import { MuxModule } from '../mux/mux.module';
import { BookmarksModule } from '../bookmarks/bookmarks.module';
import { ClassesModule } from '../classes/classes.module';
import { DocumentsModule } from '../documents/documents.module';
import { LanguagesModule } from '../languages/languages.module';
import { OrganizationsModule } from '../organizations/organization.module';
import { StatisticRubric } from '../statistics/entities/statistic-rubric.entity';
import { UserModule } from '../user/user.module';
import { AssignmentController } from './controllers/assignment.controller';
import { ClassTopicSubmissionController } from './controllers/class-topic-submission.controller';
import { GlobalAssignmentController } from './controllers/global-assignment.controller';
import { GlobalSubmissionController } from './controllers/global-submission.controller';
import { KnowledgePointClassificationController } from './controllers/knowledge-point-classification.controller';
import { KnowledgePointOwnerController } from './controllers/knowledge-point-owner.controller';
import { KnowledgePointController } from './controllers/knowledge-point.controller';
import { RubricNameController } from './controllers/rubric-name.controller';
import { RubricTypeController } from './controllers/rubric-type.controller';
import { SubmissionFlagController } from './controllers/submission-flag.controller';
import { SubmissionController } from './controllers/submission.controller';
import { AssignmentClassification } from './entities/assignment-classification.entity';
import { AssignmentEssayType } from './entities/assignment-essay-type.entity';
import { AssignmentJournalType } from './entities/assignment-journal-type.entity';
import { AssignmentOverallStatusType } from './entities/assignment-overall-status-type.entity';
import { AssignmentProgress } from './entities/assignment-progress.entity';
import { AssignmentStatus } from './entities/assignment-status.entity';
import { AssignmentType } from './entities/assignment-type.entity';
import { AssignmentWritingPromptType } from './entities/assignment-writing-prompt-type.entity';
import { Assignment } from './entities/assignment.entity';
import { FeedbackGrade } from './entities/feedback-grade.entity';
import { FeedbackKnowledgePoint } from './entities/feedback-knowledge-point.entity';
import { FeedbackType } from './entities/feedback-type.entity';
import { KnowledgePointClassification } from './entities/knowledge-point-classification.entity';
import { KnowledgePointOwner } from './entities/knowledge-point-owner.entity';
import { KnowledgePoint } from './entities/knowledge-point.entity';
import { ReadingDifficultyLevel } from './entities/reading-difficulty-level.entity';
import { RubricName } from './entities/rubric-name.entity';
import { RubricType } from './entities/rubric-type.entity';
import { SubmissionStatusType } from './entities/submission-status-type.entity';
import { SubmissionTimingDefinition } from './entities/submission-timing-definition.entity';
import { SubmissionTypeUsageType } from './entities/submission-type-usage-type.entity';
import { SubmissionType } from './entities/submission-type.entity';
import { Submission } from './entities/submission.entity';
import { SubmissionVideo } from './entities/submission-video.entity';
import { VideoComment } from './entities/video-comment.entity';
import { AssignmentClassificationService } from './services/assignment/assignment-classification.service';
import { AssignmentContext } from './services/assignment/assignment-context.service';
import { AssignmentProgressService } from './services/assignment/assignment-progress.service';
import { AssignmentStatusService } from './services/assignment/assignment-status.service';
import { AssignmentTypeService } from './services/assignment/assignment-type.service';
import { AssignmentService } from './services/assignment/assignment.service';
import { FeedbackGradeService } from './services/feedback/feedback-grade.service';
import { FeedbackKnowledgePointService } from './services/feedback/feedback-knowledge-point.service';
import { FeedbackTypeService } from './services/feedback/feedback-type.service';
import { KnowledgePointClassificationService } from './services/knowledge-point/knowledge-point-classification.service';
import { KnowledgePointOwnerService } from './services/knowledge-point/knowledge-point-owner.service';
import { KnowledgePointService } from './services/knowledge-point/knowledge-point.service';
import { ReadingDifficultyLevelService } from './services/reading-difficulty-level/reading-difficulty-level.service';
import { RubricNameService } from './services/rubric/rubric-name.service';
import { RubricTypeService } from './services/rubric/rubric-type.service';
import { SubmissionAIService } from './services/submission/submission-ai.service';
import { SubmissionContext } from './services/submission/submission-context.service';
import { SubmissionFlagsService } from './services/submission/submission-flags.service';
import { SubmissionStatusTypeService } from './services/submission/submission-status-type.service';
import { SubmissionTypeUsageTypeService } from './services/submission/submission-type-usage-type.service';
import { SubmissionTypeService } from './services/submission/submission-type.service';
import { SubmissionService } from './services/submission/submission.service';
import { SubmissionVideoService } from './services/submission-video/submission-video.service';
import { VideoValidationService } from './services/video-validation/video-validation.service';
import { VideoCommentService } from './services/video-comment/video-comment.service';
@Module({
  imports: [
    TypeOrmModule.forFeature([
      Assignment,
      AssignmentClassification,
      AssignmentEssayType,
      AssignmentJournalType,
      AssignmentWritingPromptType,
      AssignmentOverallStatusType,
      AssignmentProgress,
      AssignmentStatus,
      AssignmentType,
      FeedbackGrade,
      FeedbackKnowledgePoint,
      FeedbackType,
      KnowledgePoint,
      KnowledgePointClassification,
      KnowledgePointOwner,
      ReadingDifficultyLevel,
      RubricType,
      RubricName,
      StatisticRubric,
      Submission,
      SubmissionVideo,
      VideoComment,
      SubmissionStatusType,
      SubmissionTimingDefinition,
      SubmissionType,
      SubmissionTypeUsageType,
    ]),
    forwardRef(() => AIModule),
    forwardRef(() => DocumentsModule),
    forwardRef(() => ClassesModule),
    forwardRef(() => BookmarksModule),
    forwardRef(() => UserModule),
    forwardRef(() => OrganizationsModule),
    forwardRef(() => LanguagesModule),
    forwardRef(() => ConfigModule),
    forwardRef(() => MuxModule),
  ],
  exports: [
    AssignmentService,
    SubmissionService,
    SubmissionAIService,
    AssignmentContext,
    SubmissionContext,
    AssignmentStatusService,
    AssignmentProgressService,
    AssignmentTypeService,
    FeedbackTypeService,
    SubmissionStatusTypeService,
    SubmissionTypeService,
    SubmissionTypeUsageTypeService,
    KnowledgePointClassificationService,
    KnowledgePointService,
    FeedbackKnowledgePointService,
    FeedbackGradeService,
    RubricNameService,
    RubricTypeService,
    SubmissionFlagsService,
    TypeOrmModule.forFeature([Submission]),
    AssignmentClassificationService,
    ReadingDifficultyLevelService,
  ],
  providers: [
    AssignmentService,
    SubmissionService,
    SubmissionAIService,
    SubmissionVideoService,
    VideoValidationService,
    VideoCommentService,
    AssignmentContext,
    SubmissionContext,
    AssignmentStatusService,
    AssignmentProgressService,
    AssignmentTypeService,
    FeedbackTypeService,
    SubmissionTypeService,
    SubmissionStatusTypeService,
    SubmissionTypeUsageTypeService,
    KnowledgePointClassificationService,
    KnowledgePointOwnerService,
    KnowledgePointService,
    FeedbackKnowledgePointService,
    FeedbackGradeService,
    RubricNameService,
    RubricTypeService,
    SubmissionFlagsService,
    AssignmentClassificationService,
    ReadingDifficultyLevelService,
  ],
  controllers: [
    AssignmentController,
    SubmissionController,
    GlobalAssignmentController,
    SubmissionFlagController,
    RubricTypeController,
    RubricNameController,
    KnowledgePointController,
    KnowledgePointClassificationController,
    GlobalSubmissionController,
    ClassTopicSubmissionController,
    KnowledgePointOwnerController,
  ],
})
export class AssignmentsModule {}
