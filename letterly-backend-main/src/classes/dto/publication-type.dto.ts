import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class PublicationTypeDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  publicationType: string;
}
