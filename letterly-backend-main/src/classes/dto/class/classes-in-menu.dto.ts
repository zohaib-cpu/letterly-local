import { ApiProperty } from '@nestjs/swagger';
import { DocumentDto } from '../../../documents/dto/document/document.dto';
import { Expose, Type } from 'class-transformer';

export class ClassInMenuDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  @Type(() => Number)
  public id: number;

  @Expose()
  @ApiProperty()
  className: string;

  @Expose()
  @ApiProperty({ required: false })
  description?: string;

  @Expose()
  @ApiProperty()
  @Type(() => DocumentDto)
  smallPicture: DocumentDto;

  @Expose()
  @ApiProperty({ description: 'Bookmark ID', type: 'number' })
  bookmarkId?: number | null;
}
