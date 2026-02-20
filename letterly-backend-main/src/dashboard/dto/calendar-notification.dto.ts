import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsNumber, IsString } from 'class-validator';

export class CalendarNotificationDto {
  @Expose()
  @IsString()
  @ApiProperty()
  notification: string;

  @Expose()
  @IsString()
  @ApiProperty()
  badgeName: string;

  @Expose()
  @IsString()
  @ApiPropertyOptional()
  className?: string;

  @Expose()
  @IsNumber()
  @ApiPropertyOptional()
  classId?: number;

  @Expose()
  @IsNumber()
  @ApiPropertyOptional()
  classTopicId?: number;

  @Expose()
  @IsNumber()
  @ApiPropertyOptional()
  assignmentId?: number;

  @Expose()
  @IsString()
  @ApiPropertyOptional()
  topicName?: string;

  @Expose()
  @IsString()
  @ApiPropertyOptional()
  assignmentName?: string;

  @Expose()
  @IsString()
  @ApiPropertyOptional()
  badgeTextColor?: string;

  @Expose()
  @IsString()
  @ApiPropertyOptional()
  badgeBackgroundColor?: string;

  @Expose()
  @IsString()
  from?: string;

  @Expose()
  @IsNumber()
  @ApiPropertyOptional()
  emailId?: number;

  @Expose()
  @IsNumber()
  @ApiPropertyOptional()
  eventId?: number;
}
