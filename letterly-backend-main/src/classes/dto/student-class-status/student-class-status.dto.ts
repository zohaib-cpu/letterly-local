import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { StudentProgressDto } from '../student-progress/student-progress.dto';

export class StudentClassStatusDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  classClosed: boolean;

  @Expose()
  @ApiProperty()
  averageGrade: number;

  @Expose()
  @ApiProperty()
  studentProgress: StudentProgressDto;
}
