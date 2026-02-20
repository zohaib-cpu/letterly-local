import {
  IsNotEmpty,
  IsString,
  IsNumber,
  IsBoolean,
  IsOptional,
} from 'class-validator';
import { ArrayValueDto } from './document-tag-type-array-value.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDocumentTagTypeDto {
  @ApiProperty({ required: true })
  @IsNotEmpty()
  @IsString()
  documentTagName: string;

  @ApiProperty({ required: true, type: 'number' })
  @IsNotEmpty()
  @IsNumber()
  documentTagTypeScopeId: number;

  @ApiProperty({ required: true })
  @IsNotEmpty()
  @IsBoolean()
  arrayValue: boolean;

  @ApiProperty({ required: true, type: 'number' })
  @IsNotEmpty()
  @IsNumber()
  attributeDataTypeId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  keywordValueId?: number;

  @ApiProperty({ required: true, type: 'number' })
  @IsNotEmpty()
  @IsNumber()
  fieldTypeId: number;

  @ApiProperty({ required: true })
  @IsNotEmpty()
  @IsBoolean()
  isRequired: boolean;

  @ApiProperty({ required: false, type: [ArrayValueDto] })
  @IsOptional()
  arrayValues?: ArrayValueDto[];
}
