import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GlobalTokenLoginDto {
  @ApiProperty({
    default: 'super-turbo-tajny-secret',
  })
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  code: string;
}
