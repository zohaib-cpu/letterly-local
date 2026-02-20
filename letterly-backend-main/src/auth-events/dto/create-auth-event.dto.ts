import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
export class CreateAuthEventDto {
  @ApiProperty({
    description: 'The event name',
    example: 'login',
  })
  @IsString()
  @IsNotEmpty()
  event: string;

  @ApiProperty({
    description: 'The organization name',
    example: 'organization',
  })
  @IsString()
  @IsOptional()
  organization?: string;

  @ApiProperty({
    description: 'The user name',
    example: 'user',
  })
  @IsString()
  @IsOptional()
  user?: string;

  @ApiProperty({
    description: 'The event data',
    example: { key: 'value' },
    required: false,
  })
  @IsOptional()
  data?: Record<string, string> | null;
}
