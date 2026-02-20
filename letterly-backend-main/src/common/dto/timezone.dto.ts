import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class TimeZoneDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @Expose()
  @ApiProperty()
  public code: string;

  @Expose()
  @ApiProperty()
  public daylightSavingsTime: boolean;

  @Expose()
  @ApiProperty()
  public timeZoneName: string;

  @Expose()
  @ApiProperty()
  public active: boolean;

  @Expose()
  @ApiProperty()
  public defaultTZ: boolean;
}
