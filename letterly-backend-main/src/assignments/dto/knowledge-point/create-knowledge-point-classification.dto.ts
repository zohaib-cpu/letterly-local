import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateKnowledgePointClassificationDto {
  @Expose()
  @ApiProperty()
  @IsString()
  knowledgePointClassificationName: string;

  @Expose()
  @ApiPropertyOptional()
  @IsInt()
  @IsOptional()
  order?: number;

  @Expose()
  @ApiPropertyOptional()
  @IsInt()
  @IsOptional()
  languageId?: number;
}
