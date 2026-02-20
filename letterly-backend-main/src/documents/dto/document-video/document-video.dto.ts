import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class DocumentVideoDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;
}
