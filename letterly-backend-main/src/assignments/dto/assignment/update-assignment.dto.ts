import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UpdateAssignmentDto {
  @ApiPropertyOptional()
  @IsOptional()
  lastSave?: Date;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  latestSubmission?: number;

  @ApiPropertyOptional({ type: 'number' })
  @IsOptional()
  latestFeedback?: number;

  @ApiPropertyOptional({ type: 'number' })
  assignmentOverallStatusType?: number;

  @ApiPropertyOptional({ type: 'number' })
  overallSubmissionStatusType?: number;
}
