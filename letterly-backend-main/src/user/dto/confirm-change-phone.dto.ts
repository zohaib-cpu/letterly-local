import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length } from 'class-validator';

export class ConfirmChangePhoneDto {
  @ApiProperty()
  @IsString()
  @Length(6, 6)
  confirmationCode: string;
}
