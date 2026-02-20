import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class MuxVideoDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  @Expose()
  id: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  @Expose()
  playback: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  @Expose()
  thumbnail: string;
}
