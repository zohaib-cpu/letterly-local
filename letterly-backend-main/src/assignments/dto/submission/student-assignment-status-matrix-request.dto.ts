import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber, IsOptional } from 'class-validator';

export class StudentAssignmentStatusMatrixRequestDto {
  @ApiProperty({
    description: 'Array of student IDs to get assignment statuses for',
    example: [123, 456, 789],
    type: [Number],
  })
  @IsArray()
  @IsNumber({}, { each: true })
  studentIds: number[];

  @ApiProperty({
    description:
      'Optional array of assignment IDs to filter by. If not provided, all assignments for the class topic will be included',
    example: [1, 2, 3],
    type: [Number],
    required: false,
  })
  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  assignmentIds?: number[];
}
