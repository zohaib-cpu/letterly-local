import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { UserCourseDto } from './user-course.dto';
import { SimpleUserDto } from './simple-user.dto';

@Expose()
export class UserBillingDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty({ type: 'number' })
  @Expose()
  paymentUSD: number;

  @ApiProperty()
  @Expose()
  paymentPending: boolean;

  @ApiProperty()
  @Expose()
  paymentDate: Date;

  @ApiProperty()
  @Expose()
  @Type(() => UserCourseDto)
  userCourses: UserCourseDto[];

  @ApiProperty()
  @Expose()
  @Type(() => SimpleUserDto)
  user: SimpleUserDto;

  @ApiProperty()
  @Expose()
  @Type(() => SimpleUserDto)
  parent: SimpleUserDto;
}
