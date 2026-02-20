import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

@Expose()
export class PromoCodeDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  promoCode: string;
}
