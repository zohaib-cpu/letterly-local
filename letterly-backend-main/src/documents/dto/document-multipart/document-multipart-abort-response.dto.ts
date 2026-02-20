import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
export class AbortUploadResponseDto {
  @ApiProperty({ type: 'boolean' })
  @IsBoolean()
  @IsNotEmpty()
  success: boolean;

  @ApiProperty({ type: 'string' })
  @IsString()
  @IsNotEmpty()
  message: string;
}
