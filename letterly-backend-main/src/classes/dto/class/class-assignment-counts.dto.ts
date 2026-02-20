import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class AssignmentCountByTypeDto {
  @ApiProperty()
  @Expose()
  assignmentType: string;

  @ApiProperty()
  @Expose()
  count: number;
}

export class AssignmentStatusCountsDto {
  @ApiProperty()
  @Expose()
  totalDrafts: number;

  @ApiProperty()
  @Expose()
  totalSubmissions: number;

  @ApiProperty()
  @Expose()
  totalCompleted: number;
}

export class ClassAssignmentCountsDto {
  @ApiProperty()
  @Expose()
  classId: number;

  @ApiProperty({ type: [AssignmentCountByTypeDto] })
  @Expose()
  counts: AssignmentCountByTypeDto[];

  @ApiProperty()
  @Expose()
  totalAssignments: number;

  @ApiProperty({ type: AssignmentStatusCountsDto })
  @Expose()
  statusCounts: AssignmentStatusCountsDto;
}
