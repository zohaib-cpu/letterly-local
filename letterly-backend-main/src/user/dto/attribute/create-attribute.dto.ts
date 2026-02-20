import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { AttributeDataType } from '../../entities/attribute-data-type.entity';
import { Exists } from '../../../common/validators/exists.validator';
import { Language } from '../../../languages/entities/language.entity';

export class CreateAttributeDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  attributeName: string;

  @ApiPropertyOptional({ type: 'number' })
  @IsNumber()
  @Exists(Language, { message: 'Language not found' })
  @IsOptional()
  languageId?: number;

  @ApiProperty({ type: 'number' })
  @Exists(AttributeDataType, { message: 'Attribute data type not found' })
  @IsNumber()
  attributeDataTypeId: number;
}
