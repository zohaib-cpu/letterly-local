import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { ClassDto } from '../../classes/dto/class/classes.dto';
import { CoachesDto } from '../../user/dto/coach/coaches.dto';
import { UserLinkStatusDto } from '../../user/dto/user-link-status.dto';
import { EnrollmentCourseDto } from './enrollment-course.dto';
export class EnrollmentDto {
  @ApiProperty()
  @Type(() => EnrollmentCourseDto)
  @Expose()
  course: EnrollmentCourseDto;

  @ApiProperty()
  @Type(() => ClassDto)
  @Expose()
  class: ClassDto;

  @ApiProperty()
  @Type(() => CoachesDto)
  @Expose()
  coaches: CoachesDto;

  @ApiProperty({ type: () => UserLinkStatusDto })
  @Type(() => UserLinkStatusDto)
  @Expose()
  userLinkStatus: UserLinkStatusDto;
}
