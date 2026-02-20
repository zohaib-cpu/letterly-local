import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsArray, IsString, ValidateNested } from 'class-validator';
import { AssignmentsByDateAssignmentDto } from './assignments-by-date-assignment.dto';

export class AssignmentsByDateDto {
  @Expose()
  @IsString()
  @ApiProperty()
  date: string;

  @Expose()
  @IsArray()
  @ValidateNested({ each: true })
  @ApiProperty({ type: [AssignmentsByDateAssignmentDto] })
  assignments: AssignmentsByDateAssignmentDto[];
}
