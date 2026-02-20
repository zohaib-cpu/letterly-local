import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class AssignStudentClassCoachDto {
  @ApiProperty({ type: 'number' })
  @IsNotEmpty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ type: 'number' })
  @IsNotEmpty()
  @IsNumber()
  classId: number;

  @ApiProperty({ type: 'number' })
  @IsNotEmpty()
  @IsNumber()
  coachId: number;
}
