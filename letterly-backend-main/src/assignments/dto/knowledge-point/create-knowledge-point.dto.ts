import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsInt, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateKnowledgePointDto {
  @Expose()
  @ApiProperty()
  @IsString()
  knowledgePointName: string;

  @Expose()
  @ApiPropertyOptional({ type: 'number' })
  @IsOptional()
  @IsNumber()
  knowledgePointClassificationId: number;

  @Expose()
  @ApiPropertyOptional()
  @IsInt()
  @IsOptional()
  order?: number;
}
