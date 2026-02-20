import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { RubricNameDto } from '../../../assignments/dto/rubric/rubric-name.dto';
import { DocumentDto } from '../../../documents/dto/document/document.dto';
import { SimpleClassCourseDto } from '../../../programs/dto/simple-class-course.dto';
import { BootcampCourseDto } from '../../../programs/dto/course/bootcamp-course.dto';
import { CoachDto } from '../../../user/dto/coach.dto';
import { SimpleUserDto } from '../../../user/dto/simple-user.dto';
import { ClassTopicDto } from '../class-topic/class-topic.dto';
import { ClassTypeDto } from '../class-type/class-type.dto';

export class ClassDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  @Type(() => Number)
  public id: number;

  @Expose()
  @ApiProperty()
  className: string;

  @Expose()
  @ApiProperty({ required: false })
  description?: string;

  @Expose()
  @ApiProperty({ required: false, nullable: true })
  classOverview?: string;

  @Expose()
  @ApiProperty({ type: [String], required: false, nullable: true })
  whatYoullLearn?: string[];

  @Expose()
  @ApiProperty()
  @Type(() => ClassTypeDto)
  classType: ClassTypeDto;

  @Expose()
  @ApiProperty()
  @Type(() => DocumentDto)
  smallPicture: DocumentDto;

  @Expose()
  @ApiProperty()
  @Type(() => DocumentDto)
  largePicture: DocumentDto;

  @Expose()
  @ApiProperty()
  @Type(() => DocumentDto)
  iconPicture: DocumentDto;

  @Expose()
  @ApiProperty()
  startAt: Date;

  @Expose()
  @ApiProperty()
  endAt: Date;

  @Expose()
  @ApiProperty()
  duration: number;

  @Expose()
  @ApiProperty()
  closed: boolean;

  @Expose()
  @ApiProperty()
  active: boolean;

  @Expose()
  @ApiProperty({ description: 'Bookmark ID', type: 'number' })
  bookmarkId?: number | null;

  @Expose()
  @ApiProperty({ type: [DocumentDto] })
  documents?: DocumentDto[];

  @Expose()
  @ApiProperty()
  @Type(() => CoachDto)
  public coach: CoachDto;

  @Expose()
  @ApiProperty({
    type: [SimpleUserDto],
    description: 'Students in the class (available only for coach)',
  })
  @Type(() => SimpleUserDto)
  students?: SimpleUserDto[];

  @Expose()
  @ApiPropertyOptional()
  studentsCount?: number;

  @Expose()
  @ApiPropertyOptional()
  coursesCount?: number;

  @Expose()
  @ApiPropertyOptional({ type: [SimpleClassCourseDto] })
  @Type(() => SimpleClassCourseDto)
  classCourses?: SimpleClassCourseDto[];

  @Expose()
  @ApiPropertyOptional()
  topicsCount?: number;

  @Expose()
  @ApiPropertyOptional()
  coachesCount?: number;

  @Expose()
  @ApiPropertyOptional({
    type: [CoachDto],
    description: 'All coaches assigned to this class',
  })
  @Type(() => CoachDto)
  coaches?: CoachDto[];

  @Expose()
  @ApiPropertyOptional()
  archived?: boolean;

  @Expose()
  @ApiProperty({ type: 'number' })
  order?: number;

  @Expose()
  @ApiPropertyOptional({ type: [ClassTopicDto] })
  @Type(() => ClassTopicDto)
  classTopics?: ClassTopicDto[];

  @Expose()
  @ApiPropertyOptional()
  @Type(() => RubricNameDto)
  rubricName?: RubricNameDto;

  @Expose()
  @ApiProperty()
  createdAt: Date;

  @ApiProperty({ type: 'boolean' })
  @Expose()
  isTemplate: boolean;

  @ApiProperty({ type: 'boolean' })
  @Expose()
  purchasable: boolean;

  @ApiProperty({ type: 'boolean', description: 'Whether class belongs to a subscription program' })
  @Expose()
  isSubscriptionProgram: boolean;

  @Expose()
  @ApiProperty({ type: () => BootcampCourseDto, required: false, nullable: true })
  @Type(() => BootcampCourseDto)
  relatedBootcampCourse?: BootcampCourseDto;

  @Expose()
  @ApiProperty({ required: false, nullable: true, description: 'Custom text to display in banner byline area (for bootcamp classes)' })
  bylineText?: string;
}
