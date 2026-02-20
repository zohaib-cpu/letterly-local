import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class EventLessonProgressUpdatedDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  classId: number;

  @Expose()
  @ApiProperty({ type: 'number' })
  studentId: number;

  @Expose()
  @ApiProperty({ type: 'number' })
  organizationId: number;
}
