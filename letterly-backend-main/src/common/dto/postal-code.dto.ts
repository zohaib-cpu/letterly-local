import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import { StateProvinceDto } from './state-province.dto';
import { Expose } from 'class-transformer';

export class PostalCodeDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @Expose()
  @ApiProperty()
  public code: string;

  @Expose()
  @ApiProperty()
  public postalCode: string;

  @ApiHideProperty()
  public stateProvince: StateProvinceDto;
}
