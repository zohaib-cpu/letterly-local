import { IsString } from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { MinLength } from 'class-validator';
import { PASSWORDS } from '../../common/constants/rules.constant';

@Expose()
export class AdminPasswordDto {
  @ApiProperty({
    description: 'Password must be at least 6 characters long',
  })
  @MinLength(PASSWORDS.minLength)
  @IsString()
  password: string;
}
