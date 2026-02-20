import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { DocumentLinkStatusTypeDto } from '../document-link-status-type/document-link-status-type.dto';
import { DocumentLinkDto } from '../document-link/document-link.dto';

export class DocumentLinkStatusDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @Expose()
  @ApiProperty()
  @Type(() => DocumentLinkStatusTypeDto)
  documentLinkStatusType: DocumentLinkStatusTypeDto;

  @Expose()
  @ApiProperty()
  @Type(() => DocumentLinkDto)
  documentLink: DocumentLinkDto;
}
