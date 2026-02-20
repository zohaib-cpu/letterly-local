import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class ResendConfirmationCodeDto {
  @ApiProperty()
  @IsString()
  username: string;
}
