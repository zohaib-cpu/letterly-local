import { IsNotEmpty, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class InviteEmailsDto {
  @ApiProperty({ description: 'Emails to send' })
  @IsArray()
  @IsNotEmpty()
  emails: string[];
}
