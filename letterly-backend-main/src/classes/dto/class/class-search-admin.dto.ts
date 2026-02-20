import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsOptional } from 'class-validator';
import { ClassSearchDto } from './class-search.dto';
import { Transform } from 'class-transformer';

export class ClassSearchAdminDto extends ClassSearchDto {
  @ApiProperty({ required: false })
  @IsInt()
  @IsOptional()
  coachId?: number = null;

  @ApiPropertyOptional({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  isTemplate?: boolean = null;

  @ApiPropertyOptional({ required: false })
  @IsInt()
  @IsOptional()
  @Transform(({ value }) => (value ? Number(value) : undefined))
  classId?: number;
}
