import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNumber } from 'class-validator';

export class EnrollToClassTopicDto {
  @ApiProperty({ type: 'number' })
  @IsInt()
  @IsNumber()
  studentId: number;

  @ApiProperty({ type: 'number' })
  @IsInt()
  @IsNumber()
  classTopicId: number;
}
