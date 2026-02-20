import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNumber } from 'class-validator';

export class EnrollToClassDto {
  @ApiProperty({ type: 'number' })
  @IsInt()
  @IsNumber()
  studentId: number;

  @ApiProperty({ type: 'number' })
  @IsInt()
  @IsNumber()
  classId: number;
}
