import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { DocumentTagTypeSimplifiedDto } from './document-tag-type-simplified.dto';
import { DocumentLinkIdType } from '../../entities/document-link-id-type.entity';
import { User } from '../../../user/entities/user.entity';
import { DocumentDto } from '../document/document.dto';
export class DocumentTagDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  @Type(() => DocumentTagTypeSimplifiedDto)
  documentTagType: DocumentTagTypeSimplifiedDto;

  @ApiProperty()
  @Type(() => DocumentLinkIdType)
  documentLinkIdType: DocumentLinkIdType;

  @ApiProperty({ type: 'number' })
  @Expose()
  ownerId: number;

  @ApiProperty()
  @Type(() => User)
  user: User;

  @ApiProperty()
  @Expose()
  metaDataValue: string | DocumentDto;

  @ApiPropertyOptional()
  @Expose()
  metaDataFile?: DocumentDto;
}
