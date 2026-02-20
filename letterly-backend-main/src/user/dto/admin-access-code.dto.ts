import { IsOptional, IsString, MaxLength } from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { MinLength } from 'class-validator';
import { ACCESS_CODES } from '../../common/constants/rules.constant';

@Expose()
export class AdminAccessCodeDto {
  @ApiProperty({
    required: false,
    description: `Access code must be at least ${ACCESS_CODES.minLength} characters long and at most ${ACCESS_CODES.maxLength} characters long. If empty it will generate a new access code.`,
  })
  @MinLength(ACCESS_CODES.minLength)
  @MaxLength(ACCESS_CODES.maxLength)
  @IsString()
  @IsOptional()
  accessCode?: string;
}
