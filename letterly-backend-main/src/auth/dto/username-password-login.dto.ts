import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class UsernamePasswordLoginDto {
  @ApiProperty({
    example: 'user@letterly.io',
    description: 'User email address',
  })
  @IsNotEmpty()
  @IsEmail()
  username: string;

  @ApiProperty({
    example: 'FileSuccessfullyLinkedAndSecured544123!',
    description: 'User password',
  })
  @IsNotEmpty()
  @IsString()
  @MinLength(6)
  password: string;
}
