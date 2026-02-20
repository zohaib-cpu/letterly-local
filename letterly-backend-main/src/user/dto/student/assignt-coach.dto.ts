import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class AssignCoachDto {
  @ApiProperty({ type: 'number' })
  @IsNotEmpty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ type: 'number' })
  @IsNotEmpty()
  @IsNumber()
  coachId: number;
}
