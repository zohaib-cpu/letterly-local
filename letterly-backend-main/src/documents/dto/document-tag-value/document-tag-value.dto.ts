import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class DocumentTagValueDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @Expose()
  @ApiProperty()
  code: string;

  @Expose()
  @ApiProperty()
  documentTagValue: string;

  @Expose()
  @ApiProperty()
  order: number;
}
