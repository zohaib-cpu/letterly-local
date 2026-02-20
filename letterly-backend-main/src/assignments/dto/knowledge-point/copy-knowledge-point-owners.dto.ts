import { ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';

export class CopyKnowledgePointOwnersDto {
  @Expose()
  @ApiPropertyOptional({ type: Number })
  @IsInt()
  @IsOptional()
  fromClassId: number;

  @Expose()
  @ApiPropertyOptional({ type: Number })
  @IsInt()
  @IsOptional()
  fromLessonId: number;

  @Expose()
  @ApiPropertyOptional({ type: Number })
  @IsInt()
  @IsOptional()
  fromAssignmentId: number;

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
