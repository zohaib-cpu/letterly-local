import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt } from 'class-validator';

export class UpdateAssignmentStatusDto {
  @IsInt()
  @ApiPropertyOptional({ type: 'number' })
  assignmentOverallStatusType?: number;

  @IsInt()
  @ApiPropertyOptional({ type: 'number' })
  submissionStatusType?: number;
}
