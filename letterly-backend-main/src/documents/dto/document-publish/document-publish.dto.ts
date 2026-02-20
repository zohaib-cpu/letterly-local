import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, ValidateIf } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class DocumentPublishItemDto {
  @ApiProperty({ type: 'number' })
  @IsNumber()
  documentTagTypeId: number;

  @ApiProperty({
    oneOf: [{ type: 'string' }, { type: 'string', format: 'binary' }],
    description: 'Can be either a string value or a file',
  })
  @ValidateIf((o) => typeof o.metaDataValue === 'string')
  @IsString()
  metaDataValue: string | Express.Multer.File | any;
}

export class DocumentPublishDto {
  @ApiProperty({
    description: 'Document Link ID Type',
    example: 1,
    type: 'number',
  })
  @IsNumber()
  @IsNotEmpty()
  documentLinkIdTypeId: number;

  @ApiProperty({
    type: [DocumentPublishItemDto],
    description: 'Document publish data',
    example: [
      {
        documentTagTypeId: 1,
        metaDataValue: 'some value',
      },
    ],
  })
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      try {
        return JSON.parse(value);
      } catch {
        return value;
      }
    }
    return value;
  })
  @IsNotEmpty()
  @Type(() => DocumentPublishItemDto)
  documentTags: DocumentPublishItemDto[];
}
