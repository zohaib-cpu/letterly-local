import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { ClassCourseDto } from '../class-course.dto';
import { LanguageDto } from '../../../languages/dto/language/language.dto';
import { ProgramDto } from '../program/program.dto';
import { SimpleCourseDto } from './simple-course.dto';

export class CourseDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  @Type(() => Number)
  public id: number;

  @ApiProperty({ type: 'number' })
  @Expose()
  order: number;

  @ApiProperty()
  @Expose()
  courseName: string;

  @ApiPropertyOptional()
  @Expose()
  courseSubName?: string;

  @ApiProperty({
    type: () => ClassCourseDto,
    isArray: true,
    required: false,
  })
  @Type(() => ClassCourseDto)
  @Expose()
  classCourses: ClassCourseDto[];

  @ApiProperty({
    type: 'number',
  })
  @Expose()
  classSelector: number;

  @ApiProperty({
    type: 'string',
  })
  @Expose()
  classSelectorName: string;

  @ApiProperty({ type: 'number' })
  @Expose()
  costUSD: number;

  @ApiProperty({
    type: () => CourseDto,
    isArray: true,
  })
  @Type(() => CourseDto)
  @Expose()
  subCourses: CourseDto[];

  @ApiProperty({ type: 'boolean' })
  @Expose()
  purchasable: boolean;

  @ApiProperty({ type: () => LanguageDto })
  @Expose()
  @Type(() => LanguageDto)
  language: LanguageDto;

  @ApiPropertyOptional({ type: () => ProgramDto, required: false })
  @Expose()
  @Type(() => ProgramDto)
  program?: ProgramDto;

  @ApiProperty({ type: 'boolean' })
  @Expose()
  tutoringSubjects: boolean;

  @ApiProperty({ type: () => SimpleCourseDto, required: false })
  @Expose()
  @Type(() => SimpleCourseDto)
  owningCourse?: SimpleCourseDto;

  @ApiProperty({ type: 'boolean' })
  @Expose()
  subscription: boolean;

  @ApiProperty({ type: 'date' })
  @Expose()
  subscriptionFrom: Date;

  @ApiProperty({ type: 'date' })
  @Expose()
  subscriptionTo: Date;

  @ApiProperty({ type: 'boolean' })
  @Expose()
  active: boolean;
}
