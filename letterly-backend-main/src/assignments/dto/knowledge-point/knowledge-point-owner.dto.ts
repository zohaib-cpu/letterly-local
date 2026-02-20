import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { KnowledgePointDto } from './knowledge-point.dto';
import { AssignmentDto } from '../assignment/assignment.dto';
import { ClassTopicDto } from '../../../classes/dto/class-topic/class-topic.dto';
import { ClassDto } from '../../../classes/dto/class/classes.dto';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';

export class KnowledgePointOwnerDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  @Type(() => KnowledgePointDto)
  knowledgePoint: KnowledgePointDto;

  @Expose()
  @ApiProperty()
  @Type(() => AssignmentDto)
  assignment?: AssignmentDto;

  @Expose()
  @ApiProperty({ required: false })
  @Type(() => ClassTopicDto)
  classTopic?: ClassTopicDto;

  @Expose()
  @ApiProperty({ required: false })
  @Type(() => ClassDto)
  class?: ClassDto;

  @Expose()
  @ApiProperty({ required: false })
  @Type(() => OrganizationDto)
  organization?: OrganizationDto;

  @Expose()
  @ApiProperty({ type: 'number' })
  order: number;
}
