import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Transform, Type } from 'class-transformer';
import { DocumentDto } from '../../../documents/dto/document/document.dto';
import { COURSE_CLASS_SELECTOR } from '../../../programs/constants/course-class-selector.constant';

export class SspCourseDto {
  @ApiProperty({
    description: 'The unique identifier of the course',
    example: 1,
  })
  @Transform(({ value }) => Number(value))
  @Expose()
  id: number;

  @ApiProperty({
    description: 'The name of the course',
    example: 'Course Name',
  })
  @Expose()
  courseName: string;

  @ApiPropertyOptional({
    description: 'The sub name of the course',
    example: 'Course Sub Name',
  })
  @Expose()
  courseSubName: string;

  @ApiProperty({
    enum: COURSE_CLASS_SELECTOR,
    default: COURSE_CLASS_SELECTOR.SELECT_MORE_THAN_ONE,
  })
  @Expose()
  classSelector: COURSE_CLASS_SELECTOR;

  @ApiProperty({
    type: 'string',
  })
  @Expose()
  classSelectorName: string;

  @ApiProperty({
    description: 'The cost of the course',
    example: 100,
  })
  @Expose()
  costUSD: number;

  @ApiProperty({
    description: 'The subscription of the course',
  })
  @Expose()
  subscription: boolean;

  @ApiProperty({
    description: 'The subscription from of the course',
  })
  @Expose()
  subscriptionFrom: Date;

  @ApiProperty({
    description: 'The subscription to of the course',
  })
  @Expose()
  subscriptionTo: Date;

  @ApiProperty({
    description: 'The order of the course',
  })
  @Expose()
  order: number;

  @Expose()
  @ApiPropertyOptional({
    description: 'The large picture of the course',
    type: DocumentDto,
  })
  @Type(() => DocumentDto)
  largePicture: DocumentDto;
}
