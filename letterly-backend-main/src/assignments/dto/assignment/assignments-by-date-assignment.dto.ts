import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IsString } from 'class-validator';
import { AssignmentsByDateAssignmentStatusDto } from './assignments-by-date-assignment-status.dto';

export class AssignmentsByDateAssignmentDto {
  @Expose()
  @IsString()
  @ApiProperty()
  id: string;

  @Expose()
  @IsString()
  @ApiProperty()
  assignmentName: string;

  @Expose()
  @ApiProperty({ type: () => AssignmentsByDateAssignmentStatusDto })
  @Type(() => AssignmentsByDateAssignmentStatusDto)
  assignmentStatus: AssignmentsByDateAssignmentStatusDto;
}
