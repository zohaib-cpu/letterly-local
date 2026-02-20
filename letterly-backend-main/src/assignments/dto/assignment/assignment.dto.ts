import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { ClassDto } from 'src/classes/dto/class/classes.dto';
import { CoachesDto } from 'src/user/dto/coach/coaches.dto';
import { ClassTopicDto } from '../../../classes/dto/class-topic/class-topic.dto';
import { StudentClassStatusDto } from '../../../classes/dto/student-class-status/student-class-status.dto';
import { DocumentDto } from '../../../documents/dto/document/document.dto';
import { ReadingDifficultyLevelDto } from '../common/reading-difficulty-level.dto';
import { RubricNameDto } from '../common/rubric-name.dto';
import { RubricTypeDto } from '../common/rubric-type.dto';
import { KnowledgePointGroupedDto } from '../knowledge-point/knowledge-point-grouped.dto';
import { AssignmentClassificationDto } from './assignment-classification.dto';
import { AssignmentStatusDto } from './assignment-status.dto';
import { AssignmentTypeDto } from './assignment-type.dto';
export class AssignmentDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty({
    description: 'Simplified class information',
    type: 'object',
    properties: {
      id: { type: 'number' },
      className: { type: 'string' },
    },
  })
  class: Pick<ClassDto, 'id' | 'className'>;

  @Expose()
  @ApiProperty()
  @Type(() => ClassTopicDto)
  classTopic: ClassTopicDto;

  @Expose()
  @ApiProperty()
  @Type(() => AssignmentTypeDto)
  assignmentType: AssignmentTypeDto;

  @Expose()
  @ApiProperty()
  @Type(() => AssignmentClassificationDto)
  assignmentClassification: AssignmentClassificationDto;

  @Expose()
  @ApiProperty()
  assignmentName: string;

  @Expose()
  @ApiProperty()
  assignmentInstructions: string;

  @Expose()
  @ApiPropertyOptional()
  assignmentDescription?: string;

  @Expose()
  @ApiProperty()
  lastSave: Date;

  @Expose()
  @ApiProperty()
  dueDate: Date;

  @Expose()
  @ApiProperty()
  dueDateWeek?: number | null;

  @Expose()
  @ApiProperty()
  @Type(() => DocumentDto)
  picture: DocumentDto;

  @Expose()
  @ApiProperty()
  active: boolean;

  @Expose()
  @ApiProperty({ default: false })
  isFree: boolean;

  @Expose()
  @ApiProperty({
    type: 'boolean',
    description: 'Whether assignment belongs to a subscription program',
  })
  isSubscriptionProgram: boolean;

  @Expose()
  @ApiProperty()
  @Type(() => ReadingDifficultyLevelDto)
  readingDifficultyLevel: ReadingDifficultyLevelDto;

  @Expose()
  @ApiPropertyOptional()
  @Type(() => RubricNameDto)
  rubricName?: RubricNameDto;

  @Expose()
  @ApiProperty({ type: [RubricTypeDto] })
  rubricTypes?: RubricTypeDto[];

  @Expose()
  @ApiProperty()
  maxRounds: number;

  @Expose()
  @ApiProperty()
  publishingAllowed: boolean;

  @Expose()
  @ApiProperty()
  turnAroundTime: number;

  @Expose()
  @ApiProperty()
  updatedAt: Date;

  @Expose()
  @ApiProperty()
  createdAt: Date;

  @Expose()
  @ApiPropertyOptional({ type: () => AssignmentStatusDto })
  @Type(() => AssignmentStatusDto)
  assignmentStatus?: AssignmentStatusDto | null;

  @Expose()
  @ApiProperty()
  @Type(() => StudentClassStatusDto)
  studentClassStatus: StudentClassStatusDto;

  @Expose()
  @Type(() => KnowledgePointGroupedDto)
  @ApiProperty({ type: () => KnowledgePointGroupedDto })
  knowledgePointsGroups: KnowledgePointGroupedDto[];

  @Expose()
  @ApiProperty({ type: [DocumentDto] })
  documents?: DocumentDto[];

  @Expose()
  @ApiProperty({ type: [DocumentDto] })
  classDocuments?: DocumentDto[];

  @Expose()
  @ApiProperty({ type: [DocumentDto] })
  classTopicDocuments?: DocumentDto[];

  @Expose()
  @ApiProperty({
    description:
      'Minimum word limit for essay type OR minimum duration in seconds for video type (if 0, no minimum)',
    required: false,
    type: 'number',
    default: 100,
  })
  essayWordLimitMin?: number;

  @Expose()
  @ApiProperty({
    description:
      'Maximum word limit for essay type OR maximum duration in seconds for video type (if 0, no maximum)',
    required: false,
    type: 'number',
    default: 2000,
  })
  essayWordLimitMax?: number;

  @Expose()
  @ApiProperty({ description: 'Bookmark ID', type: 'number' })
  bookmarkId?: number | null;

  @Expose()
  @ApiPropertyOptional({ type: CoachesDto })
  @Type(() => CoachesDto)
  coaches?: CoachesDto;

  @Expose()
  @ApiProperty()
  order: number;

  @Expose()
  @ApiPropertyOptional({
    description:
      'Number of submissions the student has made for this assignment',
  })
  studentSubmissionCount?: number;
}
