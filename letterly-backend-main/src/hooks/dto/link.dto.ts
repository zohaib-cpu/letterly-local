import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class LinkDto {
  @IsString()
  @ApiProperty({
    description: 'The user ID',
    example: '1234567890',
    required: true,
  })
  cognitoId: string;

  @IsString()
  @ApiProperty({
    description: 'The provider user ID',
    example: '1234567890',
    required: true,
  })
  providerUserId: string;
}
