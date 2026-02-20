import { IsNotEmpty, IsString, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { DOCUMENT_LINK_ID_TYPE } from '../../constants/document-link-id-type.constant';

export class CreateDocumentLinkDto {
  @ApiProperty({ required: true, type: 'number' })
  @IsNotEmpty()
  @IsInt()
  documentId: number;

  @ApiProperty({
    required: false,
    default: DOCUMENT_LINK_ID_TYPE.OWNER,
    type: 'number',
  })
  @IsNotEmpty()
  @IsInt()
  documentLinkIdTypeId?: number;

  @ApiProperty({ required: true, type: 'number' })
  @IsNotEmpty()
  @IsInt()
  ownerId: number;

  @ApiProperty({ required: true })
  @IsNotEmpty()
  @IsString()
  title: string;
}
