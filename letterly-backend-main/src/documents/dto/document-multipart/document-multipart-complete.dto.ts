import { IsArray, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { IsNotEmpty } from 'class-validator';
import { PartDto } from './document-multipart-part.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CompleteUploadDto {
  @ApiProperty({ type: 'string' })
  @IsString()
  @IsNotEmpty()
  fileKey: string;

  @ApiProperty({ type: 'string' })
  @IsString()
  @IsNotEmpty()
  fileName: string;

  @ApiProperty({ type: 'string' })
  @IsString()
  @IsNotEmpty()
  mimeType: string;

  @ApiProperty({ type: 'string' })
  @IsString()
  @IsNotEmpty()
  uploadId: string;

  @ApiProperty({ type: () => [PartDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PartDto)
  parts: PartDto[];
}
