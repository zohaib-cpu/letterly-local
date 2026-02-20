import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { StudentProgressDto } from '../student-progress/student-progress.dto';
import { UserDto } from '../../../user/dto/user.dto';

export class StudentLessonStatusDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @ApiProperty()
  user: UserDto;

  @ApiProperty()
  lessonClosed: boolean;

  @Expose()
  @ApiProperty()
  averageGrade: number;

  @Expose()
  @ApiProperty()
  studentProgress: StudentProgressDto;
}
