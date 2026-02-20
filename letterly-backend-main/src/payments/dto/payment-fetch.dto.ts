import { ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import { IsBoolean, IsDate, IsNumber, IsOptional } from 'class-validator';
import { PageFetchWithSearchDto } from '../../common/dto/page-fetch-with-search.dto';

@Expose()
export class PaymentFetchDto extends PageFetchWithSearchDto {
  @ApiPropertyOptional()
  @Expose()
  @IsDate()
  @IsOptional()
  purchaseDateStart?: Date;

  @ApiPropertyOptional()
  @Expose()
  @IsDate()
  @IsOptional()
  purchaseDateEnd?: Date;

  @ApiPropertyOptional()
  @Expose()
  @IsNumber()
  @IsOptional()
  userId?: number;

  @ApiPropertyOptional()
  @Expose()
  @IsNumber()
  @IsOptional()
  programId?: number;

  @ApiPropertyOptional()
  @Expose()
  @IsNumber()
  @IsOptional()
  courseId?: number;

  @ApiPropertyOptional()
  @Expose()
  @IsNumber()
  @IsOptional()
  classId?: number;

  @ApiPropertyOptional()
  @Expose()
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => {
    if (obj[key] === undefined || obj[key] === null) {
      return null;
    }

    return obj[key] === 'true';
  })
  isPaid?: boolean = null;
}
