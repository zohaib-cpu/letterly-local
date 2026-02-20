import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { DocumentTagTypeScopeDto } from '../document-tag-type-scope/document-tag-type-scope.dto';
import { DocumentTagAttributeDataTypeDto } from '../document-tag-attribute-data-type/document-tag-attribute-data-type.dto';
import { DocumentTagKeywordTypeDto } from '../document-tag-keyword-type/document-tag-keyword-type.dto';
import { DocumentTagFieldTypeDto } from '../document-tag-field-type/document-tag-field-type.dto';
import { DocumentTagValueDto } from '../document-tag-value/document-tag-value.dto';

export class DocumentTagTypeDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  code: string;

  @ApiProperty()
  @Expose()
  @Type(() => DocumentTagTypeScopeDto)
  documentTagTypeScope: DocumentTagTypeScopeDto;

  @ApiProperty()
  @Expose()
  documentTagName: string;

  @ApiProperty()
  @Expose()
  arrayValue: boolean;

  @ApiProperty()
  @Expose()
  @Type(() => DocumentTagAttributeDataTypeDto)
  attributeDataType: DocumentTagAttributeDataTypeDto;

  @ApiProperty()
  @Expose()
  @Type(() => DocumentTagKeywordTypeDto)
  keywordValue: DocumentTagKeywordTypeDto;

  @ApiProperty()
  @Expose()
  @Type(() => DocumentTagFieldTypeDto)
  fieldType: DocumentTagFieldTypeDto;

  @ApiProperty()
  @Expose()
  isRequired: boolean;

  @ApiProperty({ type: [DocumentTagValueDto], required: false, isArray: true })
  @Expose()
  @Type(() => DocumentTagValueDto)
  arrayValues?: DocumentTagValueDto[];
}
