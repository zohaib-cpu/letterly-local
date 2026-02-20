import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsDate } from 'class-validator';

export class MatrixKnowledgePointDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  knowledgePointId: number;

  @Expose()
  @ApiProperty({ type: 'number' })
  percentage: number | null;

  @Expose()
  @ApiProperty()
  textColor: string;

  @Expose()
  @ApiProperty()
  boxColor: string;

  @Expose()
  @ApiProperty()
  dulled: boolean;

  @Expose()
  @ApiProperty()
  lastPracticed: Date;
}

export class AggregatedMatrixItemDto {
  @Expose()
  @ApiProperty()
  classificationGroupId: string;

  @Expose()
  @ApiProperty({ type: [MatrixKnowledgePointDto] })
  knowledgePoints: MatrixKnowledgePointDto[];
}

// DTO for the array of rubric items
export class AggregatedMatrixDivisionDto {
  @Expose()
  @ApiProperty({ type: [AggregatedMatrixItemDto] })
  matrix: AggregatedMatrixItemDto[];

  @Expose()
  @IsDate()
  @ApiProperty({ required: true })
  dateFrom: Date;

  @Expose()
  @IsDate()
  @ApiProperty({ required: true })
  dateTo: Date;
}

export class AggregatedMatrixKnowledgePointDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  knowledgePointId: number;

  @Expose()
  @ApiProperty()
  knowledgePointName: string;
}

export class AggregatedMatrixClassificationGroupDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  classificationGroupId: number;

  @Expose()
  @ApiProperty()
  classificationGroupName: string;

  @Expose()
  @ApiProperty({ type: [AggregatedMatrixDivisionDto] })
  knowledgePoints: AggregatedMatrixKnowledgePointDto[];
}

export class AggregatedMatrixDto {
  @Expose()
  @ApiProperty({ type: [AggregatedMatrixDivisionDto] })
  classificationGroups: AggregatedMatrixClassificationGroupDto[];

  @Expose()
  @ApiProperty({ type: [AggregatedMatrixDivisionDto] })
  divisions: AggregatedMatrixDivisionDto[];
}
