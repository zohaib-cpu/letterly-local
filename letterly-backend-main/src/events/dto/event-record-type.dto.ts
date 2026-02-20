import { ApiProperty } from '@nestjs/swagger';
import { EventActionTypeDto } from './event-action-type.dto';
import { Expose } from 'class-transformer';

export class EventRecordTypeDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  code: string;

  @ApiProperty()
  @Expose()
  tableType: string;

  @ApiProperty()
  @Expose()
  eventActionType: EventActionTypeDto;
}
