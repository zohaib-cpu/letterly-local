import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { EnumDto } from './enum.dto';
import { UserLinkTypeDto } from '../../user/dto/user-link-type.dto';

export class AssignmentsStatusDto {
  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public assignmentStatus: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public assignmentProgress: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public assignmentType: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public lesson: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public dueDateWeek: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public student: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public priority: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public assignmentClassification: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public readingDifficultyLevel: EnumDto[];
}

export class ClassesStatusDto {
  @Expose()
  @ApiProperty({
    type: [EnumDto],
    description: 'If organizationId is empty, it will return empty array',
  })
  @Type(() => EnumDto)
  public type: EnumDto[];

  @Expose()
  @ApiProperty({
    type: [EnumDto],
    description: 'If organizationId is empty, it will return empty array',
  })
  @Type(() => EnumDto)
  public studentProgress: EnumDto[];
}

export class BookmarksStatusDto {
  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public type: EnumDto[];
}

export class FeedbackStatusDto {
  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public type: EnumDto[];
}

export class SubmissionStatusDto {
  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public statusType: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public submissionType: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public submissionUsageType: EnumDto[];
}

export class KnowledgePointDto {
  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public classification: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public knowledgePoint: EnumDto[];
}

export class FiltersDto {
  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public publicationType: EnumDto[];

  @Expose()
  @ApiProperty({ type: [AssignmentsStatusDto] })
  @Type(() => AssignmentsStatusDto)
  public assignments: AssignmentsStatusDto;

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public lessons: EnumDto[];

  @Expose()
  @ApiProperty({ type: [ClassesStatusDto] })
  @Type(() => ClassesStatusDto)
  public classes: ClassesStatusDto;

  @Expose()
  @ApiProperty({ type: [BookmarksStatusDto] })
  @Type(() => BookmarksStatusDto)
  public bookmarks: BookmarksStatusDto;

  @Expose()
  @ApiProperty({ type: [FeedbackStatusDto] })
  @Type(() => FeedbackStatusDto)
  public feedbacks: FeedbackStatusDto;

  @Expose()
  @ApiProperty({ type: [SubmissionStatusDto] })
  @Type(() => SubmissionStatusDto)
  public submissions: SubmissionStatusDto;

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => KnowledgePointDto)
  public knowledgePoints: KnowledgePointDto;

  @Expose()
  @ApiProperty({ type: [UserLinkTypeDto] })
  @Type(() => UserLinkTypeDto)
  public userLinkTypes: UserLinkTypeDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public globalSearch: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public householdResources: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public eventRecordTypes: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public userLinkStatus: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public userLinkTypesParentsGuardians: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public userLinkTypesParentsGuardianStudent: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public coursesClassSelector: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public assignmentSortType: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public classSortType: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public classTopicSortType: EnumDto[];
}
