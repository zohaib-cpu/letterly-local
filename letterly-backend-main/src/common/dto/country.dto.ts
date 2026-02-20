import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class CountryDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @Expose()
  @ApiProperty()
  public code: string;

  @Expose()
  @ApiProperty()
  public countryName: string;

  @Expose()
  @ApiProperty()
  public countryCode: string;
}
