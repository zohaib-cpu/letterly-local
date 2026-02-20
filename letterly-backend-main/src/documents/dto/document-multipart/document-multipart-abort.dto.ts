import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
export class AbortUploadDto {
  @ApiProperty({ type: 'string' })
  @IsString()
  @IsNotEmpty()
  fileKey: string;

  @ApiProperty({ type: 'string' })
  @IsString()
  @IsNotEmpty()
  uploadId: string;
}
