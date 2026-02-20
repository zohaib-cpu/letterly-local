import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { RubricNameDto } from '../../../assignments/dto/rubric/rubric-name.dto';
import { DocumentDto } from '../../../documents/dto/document/document.dto';
import { CoachDto } from '../../../user/dto/coach.dto';
import { ClassDto } from '../class/classes.dto';
import { PublicationTypeDto } from '../publication-type.dto';
import { TopicDto } from '../topic/topic.dto';

export class ClassTopicDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  @Type(() => ClassDto)
  public class: ClassDto;

  @Expose()
  @ApiProperty()
  @Type(() => TopicDto)
  public topic: TopicDto;

  @Expose()
  @ApiProperty()
  @Type(() => CoachDto)
  public coach: CoachDto;

  @Expose()
  @ApiProperty({ required: false })
  @Type(() => DocumentDto)
  public image?: DocumentDto;

  @Expose()
  @ApiProperty({ required: false })
  public description?: string;

  @Expose()
  @ApiProperty()
  public title: string;

  @Expose()
  @ApiProperty({ required: false })
  @Type(() => PublicationTypeDto)
  public publicationType?: PublicationTypeDto;

  @Expose()
  @ApiProperty()
  public averageGrade: number;

  @Expose()
  @ApiProperty()
  public averageGradeTime: Date;

  @Expose()
  @ApiProperty()
  public active: boolean;

  @Expose()
  @ApiProperty()
  public closed: boolean;

  @Expose()
  @ApiProperty()
  public archive: boolean;

  @Expose()
  @ApiProperty({ required: false })
  public archivedAt?: Date;

  @Expose()
  @ApiProperty({ required: false })
  public createdAt?: Date;

  @Expose()
  @ApiProperty({ required: false })
  public updatedAt?: Date;

  @Expose()
  @ApiProperty({ description: 'Bookmark ID', type: 'number' })
  public bookmarkId?: number | null;

  @Expose()
  @ApiProperty({ required: false, type: 'number' })
  public order?: number;

  @Expose()
  @ApiProperty({ type: [DocumentDto] })
  public documents?: DocumentDto[];

  @Expose()
  @ApiPropertyOptional()
  @Type(() => RubricNameDto)
  rubricName?: RubricNameDto;

  @ApiProperty({
    type: 'boolean',
    description: 'Whether class topic belongs to a subscription program',
  })
  @Expose()
  isSubscriptionProgram: boolean;
}
