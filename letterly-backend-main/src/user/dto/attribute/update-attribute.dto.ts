import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class UpdateAttributeDto {
  @ApiProperty()
  @IsString()
  @IsOptional()
  attributeName?: string;
}
