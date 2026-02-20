import { IsNotEmpty, IsString, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UploadDocumentDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  title: string;

  @IsInt()
  @ApiProperty({ required: true, type: 'number' })
  documentTypeId: number;
}
