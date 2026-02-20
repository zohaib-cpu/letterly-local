import { ApiProperty } from '@nestjs/swagger';
import { LanguageDto } from '../../../languages/dto/language/language.dto';
import { Expose, Type } from 'class-transformer';
import { FileExtensionDto } from '../file-extension/file-extension.dto';

export class DocumentTypeDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @Expose()
  @ApiProperty()
  code: string;

  @Expose()
  @ApiProperty()
  documentTypeName: string;

  @Expose()
  @ApiProperty()
  contentDisposition: string;

  @Expose()
  @ApiProperty()
  icon: string;

  @Expose()
  @Type(() => FileExtensionDto)
  @ApiProperty({ type: [FileExtensionDto] })
  fileExtensions: FileExtensionDto[];

  @ApiProperty()
  @Type(() => LanguageDto)
  language: LanguageDto;
}
