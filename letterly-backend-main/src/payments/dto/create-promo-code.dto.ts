import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDate,
  IsNumber,
  IsOptional,
  IsString,
  ValidateIf,
} from 'class-validator';

export class CreatePromoCodeDto {
  @ApiProperty()
  @IsString()
  promoCode: string;

  @ApiPropertyOptional({ type: 'number', nullable: true })
  @IsNumber()
  @IsOptional()
  course?: number | null;

  @ApiPropertyOptional({ type: 'number', nullable: true })
  @ValidateIf((o) => !o?.discountPercentage)
  @IsNumber()
  @IsOptional()
  discountValue?: number | null;

  @ApiPropertyOptional({ type: 'number', nullable: true })
  @ValidateIf((o) => !o?.discountValue)
  @IsNumber()
  @IsOptional()
  discountPercentage?: number | null;

  @ApiProperty()
  @IsBoolean()
  active: boolean;

  @ApiPropertyOptional()
  @IsDate()
  @IsOptional()
  validStartDate?: Date;

  @ApiPropertyOptional()
  @IsDate()
  @IsOptional()
  validEndDate?: Date;
}
