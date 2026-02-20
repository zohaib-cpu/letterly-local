import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import { StateProvinceDto } from './state-province.dto';
import { Exclude, Expose } from 'class-transformer';

export class CityDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  public code: string;

  @Expose()
  @ApiProperty()
  public cityName: string;

  @Exclude()
  @ApiHideProperty()
  public stateProvince: StateProvinceDto;
}
