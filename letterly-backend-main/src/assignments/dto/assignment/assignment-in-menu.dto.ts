import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class AssignmentInMenuDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  assignmentName: string;

  @Expose()
  @ApiProperty()
  maxRounds: number;

  @Expose()
  @ApiProperty()
  round: number;
}
