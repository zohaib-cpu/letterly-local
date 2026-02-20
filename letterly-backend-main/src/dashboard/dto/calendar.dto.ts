import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsArray, IsString, ValidateNested } from 'class-validator';
import { CalendarNotificationDto } from './calendar-notification.dto';

export class CalendarDto {
  @Expose()
  @IsString()
  @ApiProperty()
  date: string;

  @Expose()
  @IsArray()
  @ValidateNested({ each: true })
  @ApiProperty({ type: [CalendarNotificationDto] })
  notifications: CalendarNotificationDto[];
}
