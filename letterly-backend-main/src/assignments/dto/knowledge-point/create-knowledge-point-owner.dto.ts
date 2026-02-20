import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';

export class CreateKnowledgePointOwnerDto {
  @Expose()
  @ApiProperty()
  @IsInt()
  knowledgePointId: number;

  @Expose()
  @ApiPropertyOptional()
  @IsInt()
  @IsOptional()
  order?: number;

  @Expose()
  @ApiPropertyOptional({ type: [Number] })
  @IsInt({ each: true })
  @IsOptional()
  organizationIds?: number[];

  @Expose()
  @ApiPropertyOptional({ type: [Number] })
  @IsInt({ each: true })
  @IsOptional()
  classIds?: number[];

  @Expose()
  @ApiPropertyOptional({ type: [Number] })
  @IsInt({ each: true })
  @IsOptional()
  lessonIds?: number[];

  @Expose()
  @ApiPropertyOptional({ type: [Number] })
  @IsInt({ each: true })
  @IsOptional()
  assignmentIds?: number[];
}
