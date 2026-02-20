import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsBoolean, IsInt, IsOptional, IsString } from 'class-validator';

export class CreateRubricTypeDto {
  @Expose()
  @IsInt()
  @ApiProperty({ type: 'number' })
  rubricNameId: number;

  @Expose()
  @IsString()
  @ApiProperty()
  code: string;

  @Expose()
  @IsInt()
  @ApiProperty({ type: 'number' })
  maxGrade: number;

  @Expose()
  @IsBoolean()
  @ApiProperty()
  totalGrade: boolean;

  @Expose()
  @IsString()
  @ApiProperty()
  rubricType: string;

  @Expose()
  @IsInt()
  @ApiProperty({ type: 'number' })
  order: number;

  @ApiProperty({ required: false, type: 'number' })
  @Expose()
  @IsInt()
  @IsOptional()
  languageId?: number;
}
