import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class CloneAssignmentDto {
  @ApiProperty({ type: 'number' })
  @IsNumber()
  assignmentId: number;

  @ApiProperty({ type: 'number' })
  @IsNumber()
  classTopicId: number;
}
