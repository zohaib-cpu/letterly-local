import { IsNotEmpty, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class StudentIdDto {
  @ApiProperty({
    type: 'number',
    description: 'The ID of the student',
    example: 1,
  })
  @IsNotEmpty()
  @IsNumber()
  studentId: number;
}
