import {
  ApiHideProperty,
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';
import { Expose, Transform, Type } from 'class-transformer';
import { AssignmentDto } from '../assignment/assignment.dto';
import { UserDto } from '../../../user/dto/user.dto';
import { SubmissionTypeDto } from './submission-type.dto';
import { SubmissionStatusTypeDto } from './submission-status-type.dto';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { FeedbackKnowledgePointDto } from '../feedback/feedback-knowledge-point.dto';
import { FeedbackGradeDto } from '../feedback/feedback-grade.dto';
import { DocumentDto } from '../../../documents/dto/document/document.dto';

export class SubmissionDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @Type(() => AssignmentDto)
  assignment: AssignmentDto;

  @Expose()
  @ApiProperty({ type: 'number' })
  @Transform(({ obj }) => {
    if (obj.student) {
      return {
        id: obj.student.id,
      };
    }
  })
  student: Pick<UserDto, 'id'>;

  @Expose()
  @ApiProperty({ type: 'number' })
  @Type(() => SubmissionTypeDto)
  submissionType: SubmissionTypeDto;

  @Expose()
  @ApiProperty({ type: 'number' })
  @Type(() => SubmissionStatusTypeDto)
  submissionStatusType: SubmissionStatusTypeDto;

  @Expose()
  @ApiProperty({ required: false })
  autosaveContent?: string;

  @Expose()
  @ApiProperty()
  submissionAt: Date;

  @Expose()
  @ApiProperty()
  submissionYear: number;

  @Expose()
  @ApiProperty()
  submissionWeek: number;

  @Expose()
  @ApiProperty({ required: false })
  feedbackDue?: Date;

  @Expose()
  @ApiProperty({ default: false, required: false })
  feedbackComplete: boolean;

  @Expose()
  @ApiProperty({ default: false })
  closed: boolean;

  @Expose()
  @ApiProperty({ type: 'number', required: false })
  @Type(() => SubmissionDto)
  beingProcessed?: SubmissionDto;

  @Expose()
  @ApiProperty({ default: false })
  plagiarized: boolean;

  @Expose()
  @ApiProperty({ required: false })
  plagiarizedDate?: Date;

  @Expose()
  @ApiProperty({ default: false })
  readyToBePublished: boolean;

  @Expose()
  @ApiProperty({ required: false })
  readyToBePublishedNotSet?: boolean;

  @Expose()
  @ApiProperty({ required: false })
  readyToBePublishedAt?: Date;

  @Expose()
  @ApiProperty({ required: false })
  publishingDenied?: boolean;

  @Expose()
  @ApiProperty({ required: false })
  publishingDeniedAt?: Date;

  @Expose()
  @ApiProperty({ default: false })
  published: boolean;

  @Expose()
  @ApiProperty({ required: false })
  publishedAt?: Date;

  @Expose()
  @ApiProperty({ required: false })
  notPublished?: boolean;

  @Expose()
  @ApiProperty({ required: false })
  notPublishedAt?: Date;

  @Expose()
  @ApiProperty({ required: false })
  processingStartedAt?: Date;

  @Expose()
  @ApiProperty({ required: false })
  processing?: boolean;

  @Expose()
  @ApiProperty({ required: false })
  processingAttempts?: number;

  @Expose()
  @Transform(({ obj }) => {
    if (obj.organization) {
      return {
        id: obj.organization.id,
      };
    }
  })
  @ApiHideProperty()
  organization?: Pick<OrganizationDto, 'id'>;

  @Expose()
  @ApiProperty({ required: false, type: [FeedbackKnowledgePointDto] })
  @Type(() => FeedbackKnowledgePointDto)
  feedbackKnowledgePoints?: FeedbackKnowledgePointDto[];

  @Expose()
  @ApiProperty({ required: false, type: [FeedbackGradeDto] })
  @Type(() => FeedbackGradeDto)
  feedbackGrades?: FeedbackGradeDto[];

  @Expose()
  @ApiProperty({ type: [DocumentDto] })
  documents?: DocumentDto[];

  @Expose()
  @ApiPropertyOptional()
  internalNotes?: string;

  @Expose()
  @ApiPropertyOptional()
  feedbackText?: string;
}
