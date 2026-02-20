import {
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsNumber,
  IsString,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { DocumentAccessPermissionDto } from '../document-access-permission/document-access-permission.dto';
import { DocumentTypeDto } from '../document-type/document-type.dto';
import { MuxVideoDto } from '../../../mux/dto/mux-video-token.dto';

export class DocumentDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsBoolean()
  @Expose()
  published: boolean;

  @ApiProperty({ required: false, type: 'number' })
  @IsOptional()
  @IsNumber()
  @Expose()
  picture?: DocumentDto;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  @Expose()
  title: string;

  @Expose()
  @ApiProperty()
  @Type(() => String)
  @IsOptional()
  documentMimeType?: string;

  @Expose()
  @ApiProperty()
  @Type(() => String)
  @IsOptional()
  documentUrl?: string;

  @Expose()
  @ApiProperty()
  @Type(() => MuxVideoDto)
  @IsOptional()
  muxVideo?: MuxVideoDto;

  @Expose()
  @ApiProperty()
  @IsOptional()
  @Type(() => DocumentAccessPermissionDto)
  documentAccessPermission?: DocumentAccessPermissionDto;

  @Expose()
  @ApiProperty()
  @IsOptional()
  @Type(() => DocumentTypeDto)
  documentType?: DocumentTypeDto;

  @Expose()
  @ApiProperty()
  @IsOptional()
  @IsBoolean()
  isDownloadable?: boolean;
}
