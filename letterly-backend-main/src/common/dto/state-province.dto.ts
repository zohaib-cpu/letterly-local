import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import { CountryDto } from './country.dto';
import { Expose } from 'class-transformer';

export class StateProvinceDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @Expose()
  @ApiProperty()
  public code: string;

  @Expose()
  @ApiProperty()
  public stateName: string;

  @ApiHideProperty()
  public country: CountryDto;
}
