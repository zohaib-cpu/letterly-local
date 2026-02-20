import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { ProgramDto } from './program/program.dto';

export class EnrollmentCourseDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  courseName: string;

  @ApiProperty()
  @Type(() => ProgramDto)
  @Expose()
  program: ProgramDto;
}
