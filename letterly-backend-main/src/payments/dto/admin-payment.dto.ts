import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { UserCourseDto } from '../../user/dto/user-course.dto';
import { PaymentProcessorDto } from './payment-processor.dto';
import { BasicUserDto } from '../../user/dto/basic-user.dto';

@Expose()
export class AdminPaymentDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  paymentUSD: number;

  @ApiProperty()
  @Expose()
  paymentDate: Date;

  @ApiProperty()
  @Expose()
  @Type(() => PaymentProcessorDto)
  paymentProcessor: PaymentProcessorDto;

  @ApiProperty()
  @Type(() => BasicUserDto)
  @Expose()
  user: BasicUserDto;

  @ApiProperty()
  @Type(() => UserCourseDto)
  @Expose()
  userCourses: UserCourseDto[];

  @ApiProperty()
  @Expose()
  paymentPending: boolean;

  @ApiProperty()
  @Expose()
  createdAt: Date;
}
