import { IsBoolean, IsString } from 'class-validator';
import { IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { DocumentDto } from '../document/document.dto';

export class CompleteUploadResponseDto extends DocumentDto {
  @ApiProperty({ type: 'string' })
  @IsString()
  @IsNotEmpty()
  fileKey: string;

  @ApiProperty({ type: 'string' })
  @IsString()
  @IsNotEmpty()
  fileName: string;

  @ApiProperty({ type: 'boolean' })
  @IsBoolean()
  @IsNotEmpty()
  success: boolean;

  @ApiProperty({ type: 'string' })
  @IsString()
  @IsNotEmpty()
  fileLocation: string;
}
