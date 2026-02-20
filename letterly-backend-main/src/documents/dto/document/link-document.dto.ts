import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Exists } from '../../../common/validators/exists.validator';
import { Document } from '../../entities/document.entity';
import { Classes } from '../../../classes/entities/classes.entity';
import { DOCUMENT_ACCESS_PERMISSION } from '../../constants/document-access-permission.constant';

export class LinkDocumentDto {
  @ApiProperty({ type: 'number' })
  @Exists(Classes, { message: 'Provided class not found' })
  @IsNumber()
  @IsNotEmpty()
  classId: number;

  @ApiProperty({ type: 'number' })
  @Exists(Document, { message: 'Provided document not found' })
  @IsNumber()
  @IsNotEmpty()
  documentId: number;

  @ApiProperty({
    enum: [
      DOCUMENT_ACCESS_PERMISSION.COACH,
      DOCUMENT_ACCESS_PERMISSION.STUDENT,
    ],
    required: false,
    default: DOCUMENT_ACCESS_PERMISSION.COACH,
  })
  @IsInt()
  @IsOptional()
  documentAccessPermissionId?: DOCUMENT_ACCESS_PERMISSION =
    DOCUMENT_ACCESS_PERMISSION.COACH;

  @ApiProperty({ type: 'boolean', required: false, default: true })
  @IsBoolean()
  @IsOptional()
  isDownloadable?: boolean = true;
}
