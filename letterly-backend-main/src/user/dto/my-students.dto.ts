import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsDate, IsInt, IsString } from 'class-validator';

export class MyStudentsDto {
  @ApiProperty({
    example: 1,
    description: 'The id of the user link',
    type: 'number',
  })
  @IsInt()
  @Expose()
  id: number;

  @ApiProperty({
    example: 1,
    description: 'The id of the student',
    type: 'number',
  })
  @IsInt()
  @Expose()
  studentId: number;

  @ApiProperty({
    example: 'John',
    description: 'The first name of the student',
  })
  @IsString()
  @Expose()
  firstName: string;

  @ApiProperty({ example: 'Doe', description: 'The last name of the student' })
  @IsString()
  @Expose()
  lastName: string;

  @ApiProperty({
    example: 1,
    description: 'The number of assignments the student has',
    type: 'number',
  })
  @IsInt()
  @Expose()
  assignmentsCount: number;

  @ApiProperty({
    example: 1,
    description: 'The number of assignments the student has',
    type: 'number',
  })
  @IsInt()
  @Expose()
  waitingForFeedbackCount: number;

  @ApiProperty({
    example: '2024-01-01',
    description: 'The earliest due date of the student',
  })
  @IsDate()
  @Expose()
  earliestDueDate: Date;

  @ApiProperty({
    example: '2024-01-01',
    description: 'The earliest feedback date of the student',
  })
  @IsDate()
  @Expose()
  earliestFeedbackDate: Date;

  @ApiProperty({
    example: 'STUDENT_CLASS_COACH',
    description: 'The type of coach relationship',
  })
  @IsString()
  @Expose()
  coachType: string;
}
