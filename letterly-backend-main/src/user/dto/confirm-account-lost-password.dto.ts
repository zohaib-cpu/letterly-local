import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length } from 'class-validator';

export class ConfirmAccountLostPasswordDto {
  @ApiProperty({
    description: 'The confirmation code of the user',
  })
  @IsString()
  @Length(6, 6)
  confirmationCode: string;

  @ApiProperty({
    description: 'The sub ("user" provided in the URL) of the user',
  })
  @IsString()
  sub: string;
}
