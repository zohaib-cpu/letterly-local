import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class ColorBandDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  public code: string;

  @Expose()
  @ApiProperty()
  public textColor?: string;

  @Expose()
  @ApiProperty()
  public boxColor?: string;

  @Expose()
  @ApiProperty()
  public from: number;

  @Expose()
  @ApiProperty()
  public to: number;

  @Expose()
  @ApiProperty()
  public number: number;
}
