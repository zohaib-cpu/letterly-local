import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNumber } from 'class-validator';

export class EnrollToAssignmentDto {
  @ApiProperty({ type: 'number' })
  @IsInt()
  @IsNumber()
  studentId: number;

  @ApiProperty({ type: 'number' })
  @IsInt()
  @IsNumber()
  assignmentId: number;
}
