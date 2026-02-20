import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { DocumentDto } from '../document/document.dto';

export class DocumentLinkDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  title: string;

  @ApiProperty()
  @Expose()
  @Type(() => DocumentDto)
  document: DocumentDto;
}
