import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class ConfigurationDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @Expose()
  @ApiProperty()
  code: string;

  @Expose()
  @ApiProperty()
  configuration: Record<string, string>;
}
