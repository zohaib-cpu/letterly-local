import { ApiProperty } from '@nestjs/swagger';
import { EventRecordTypeDto } from './event-record-type.dto'; // Add this import
import { Expose, Type } from 'class-transformer';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';

export class EventDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  processed: boolean;

  @ApiProperty({ type: 'number' })
  @Expose()
  processingAttempts: number;

  @ApiProperty()
  @Expose()
  @Type(() => OrganizationDto)
  organization: OrganizationDto;

  @ApiProperty()
  @Expose()
  @Type(() => EventRecordTypeDto)
  eventRecordType: EventRecordTypeDto;

  @ApiProperty({ type: 'number' })
  @Expose()
  relatedRecordId: number;
}
