import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { ClassTopicDto } from '../../../classes/dto/class-topic/class-topic.dto';
import { ClassDto } from '../../../classes/dto/class/classes.dto';
import { DocumentDto } from '../../../documents/dto/document/document.dto';
import { RubricTypeDto } from '../common/rubric-type.dto';
import { KnowledgePointGroupedDto } from '../knowledge-point/knowledge-point-grouped.dto';

export class AssignmentDetailsDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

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
  @ApiProperty({ type: 'boolean' })
  active: boolean;

  @Expose()
  @ApiProperty({
    type: 'number',
    description: 'Class ID for fetching syllabus',
  })
  classId: number;

  @Expose()
  @ApiProperty({
    type: 'number',
    description: 'Class Topic ID for fetching syllabus',
  })
  classTopicId: number;

  @Expose()
  @ApiProperty()
  dueDate: Date;

  @Expose()
  @ApiProperty({
    type: 'boolean',
    description: 'Whether assignment belongs to a subscription program',
  })
  isSubscriptionProgram: boolean;

  @Expose()
  @ApiProperty({ type: [RubricTypeDto] })
  rubricTypes?: RubricTypeDto[];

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
    description: 'Simplified class information',
    type: 'object',
    properties: {
      id: { type: 'number' },
      className: { type: 'string' },
    },
    required: false,
  })
  @Type(() => ClassDto)
  class?: Pick<ClassDto, 'id' | 'className'>;

  @Expose()
  @ApiProperty({ type: () => ClassTopicDto, required: false })
  @Type(() => ClassTopicDto)
  classTopic?: ClassTopicDto;
}
