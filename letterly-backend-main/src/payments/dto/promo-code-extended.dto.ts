import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { CourseDto } from '../../programs/dto/course/course.dto';

@Expose()
export class PromoCodeExtendedDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  promoCode: string;

  @ApiPropertyOptional()
  @Type(() => CourseDto)
  @Expose()
  course?: CourseDto;

  @ApiProperty({ type: 'number' })
  @Expose()
  discountValue: number;

  @ApiProperty({ type: 'number' })
  @Expose()
  discountPercentage: number;

  @ApiProperty()
  @Expose()
  active: boolean;

  @ApiProperty()
  @Expose()
  validStartDate: Date;

  @ApiProperty()
  @Expose()
  validEndDate: Date | null;

  @ApiProperty()
  @Expose()
  createdAt: Date;

  @ApiProperty()
  @Expose()
  updatedAt: Date;
}
