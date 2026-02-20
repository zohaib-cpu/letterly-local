import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { CourseDto } from 'src/programs/dto/course/course.dto';
import { PromoCodeDto } from '../../payments/dto/promo-code.dto';

@Expose()
export class UserCourseDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  @Type(() => Number)
  public id: number;

  @ApiProperty({ type: 'number' })
  @Expose()
  costChargedUSD: number;

  @ApiProperty()
  @Expose()
  paid: boolean;

  @ApiProperty()
  @Expose()
  @Type(() => CourseDto)
  course: CourseDto;

  @ApiProperty()
  @Expose()
  @Type(() => PromoCodeDto)
  promoCode: PromoCodeDto;

  @ApiProperty({
    type: 'number',
    isArray: true,
  })
  @Type(() => Number)
  @Expose()
  classIds: number[];

  @ApiPropertyOptional()
  @Expose()
  paymentDate?: Date;
}
