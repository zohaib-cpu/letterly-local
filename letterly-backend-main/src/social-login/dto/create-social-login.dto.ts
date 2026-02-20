import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsNumber,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { SocialLogin } from '../entities/social-login.entity';
import { IsUnique } from '../../common/validators/is-unique.validator';

export class CreateSocialLoginDto {
  @ApiProperty()
  @IsUnique(SocialLogin, { message: 'Hash must be unique' })
  @MaxLength(50)
  @IsString()
  @IsNotEmpty()
  hash: string;

  @ApiProperty({ type: Number })
  @Max(20)
  @Min(0)
  @IsNumber()
  @IsNotEmpty()
  userTypeId: number;

  @ApiProperty()
  @MaxLength(35)
  @IsString()
  @IsNotEmpty()
  organizationSlug: string;
}
