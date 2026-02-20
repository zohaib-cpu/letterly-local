import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class AssignmentOverallStatusTypeDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  assignmentOverallStatus: string;

  @Expose()
  @ApiProperty()
  textColor?: string;

  @Expose()
  @ApiProperty()
  boxColor?: string;

  @Expose()
  @ApiProperty()
  displayText: string;
}
