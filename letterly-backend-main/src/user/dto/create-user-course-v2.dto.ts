import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsArray, IsOptional } from 'class-validator';
import { CreateUserCourseDto } from './create-user-course.dto';

@Expose()
export class CreateUserCourseDtoV2 {
  @ApiProperty({ type: CreateUserCourseDto, isArray: true })
  @IsArray()
  @IsOptional()
  userCourses?: CreateUserCourseDto[];
}
