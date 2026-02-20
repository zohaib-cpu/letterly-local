import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString, ValidateIf } from 'class-validator';

export class CreateAssignmentDocumentTagDto {
  @ApiProperty({ type: 'number' })
  @IsNumber()
  documentTagTypeId: number;

  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'Can be either a string value or a file',
  })
  @ValidateIf((o) => typeof o.metaDataValue === 'string')
  @IsString()
  metaDataValue: string | Express.Multer.File;
}
