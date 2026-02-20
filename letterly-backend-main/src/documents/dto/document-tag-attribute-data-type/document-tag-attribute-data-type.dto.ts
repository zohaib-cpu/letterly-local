import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { Language } from '../../../languages/entities/language.entity';

export class DocumentTagAttributeDataTypeDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @Expose()
  @ApiProperty()
  code: string;

  @Expose()
  @ApiProperty()
  language: Language;

  @Expose()
  @ApiProperty()
  dataTypeName: string;
}
