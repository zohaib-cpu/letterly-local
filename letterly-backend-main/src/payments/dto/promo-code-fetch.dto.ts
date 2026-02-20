import { ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { PageFetchWithSearchDto } from '../../common/dto/page-fetch-with-search.dto';
import { transformArrayFromString } from '../../helpers/transform';

@Expose()
export class PromoCodeFetchDto extends PageFetchWithSearchDto {
  @ApiPropertyOptional({
    type: [Number],
    description:
      'Filter by specific course IDs. Use empty array [] to include all courses, including promo codes not tied to specific courses.',
  })
  @IsOptional()
  @Transform(transformArrayFromString)
  courseId?: number[];

  @ApiPropertyOptional({
    description: 'Filter by active/inactive status',
  })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  active?: boolean;

  @ApiPropertyOptional({
    description: 'Filter by valid start date from (ISO date string)',
  })
  @IsDateString()
  @IsOptional()
  validStartDateFrom?: string;

  @ApiPropertyOptional({
    description: 'Filter by valid start date to (ISO date string)',
  })
  @IsDateString()
  @IsOptional()
  validStartDateTo?: string;

  @ApiPropertyOptional({
    description: 'Filter by valid end date from (ISO date string)',
  })
  @IsDateString()
  @IsOptional()
  validEndDateFrom?: string;

  @ApiPropertyOptional({
    description: 'Filter by valid end date to (ISO date string)',
  })
  @IsDateString()
  @IsOptional()
  validEndDateTo?: string;

  @ApiPropertyOptional({
    description: 'Filter by creation date from (ISO date string)',
  })
  @IsDateString()
  @IsOptional()
  createdAtFrom?: string;

  @ApiPropertyOptional({
    description: 'Filter by creation date to (ISO date string)',
  })
  @IsDateString()
  @IsOptional()
  createdAtTo?: string;

  @ApiPropertyOptional({
    description: 'Filter by specific promo code',
  })
  @IsString()
  @IsOptional()
  promoCode?: string;

  @ApiPropertyOptional({
    description: 'Filter by minimum discount value (dollar amount)',
  })
  @IsNumber()
  @IsOptional()
  @Transform(({ value }) => (value ? Number(value) : value))
  discountValueFrom?: number;

  @ApiPropertyOptional({
    description: 'Filter by maximum discount value (dollar amount)',
  })
  @IsNumber()
  @IsOptional()
  @Transform(({ value }) => (value ? Number(value) : value))
  discountValueTo?: number;

  @ApiPropertyOptional({
    description: 'Filter by minimum discount percentage',
  })
  @IsNumber()
  @IsOptional()
  @Transform(({ value }) => (value ? Number(value) : value))
  discountPercentageFrom?: number;

  @ApiPropertyOptional({
    description: 'Filter by maximum discount percentage',
  })
  @IsNumber()
  @IsOptional()
  @Transform(({ value }) => (value ? Number(value) : value))
  discountPercentageTo?: number;
}
