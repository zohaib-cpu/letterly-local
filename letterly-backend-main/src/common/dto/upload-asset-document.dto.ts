import {
  IsNotEmpty,
  IsString,
  ValidateIf,
  IsUrl,
  IsInt,
  IsOptional,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { DOCUMENT_ACCESS_PERMISSION } from '../../documents/constants/document-access-permission.constant';

export class UploadAssetDocumentDto {
  @ApiPropertyOptional({ type: 'string', format: 'binary', required: false })
  @IsOptional()
  file: Express.Multer.File;

  @ApiPropertyOptional({ type: 'string', required: false })
  @IsString()
  @ValidateIf((o) => o.url !== '')
  @IsUrl({ require_protocol: true, protocols: ['http', 'https'] })
  @IsOptional()
  url: string;

  @ApiProperty({ enum: DOCUMENT_ACCESS_PERMISSION, required: false })
  @IsInt()
  documentAccessPermissionId: DOCUMENT_ACCESS_PERMISSION;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  title: string;
}
