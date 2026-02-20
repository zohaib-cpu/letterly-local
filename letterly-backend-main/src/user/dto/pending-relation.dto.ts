import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsOptional, IsString } from 'class-validator';

export class PendingRelationDto {
  @ApiProperty()
  @IsString()
  @Expose()
  firstName: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  @Expose()
  middleName?: string;

  @ApiProperty()
  @IsString()
  @Expose()
  lastName: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  @Expose()
  hash?: string;

  @ApiProperty()
  @IsString()
  @Expose()
  createdAt: string;

  @ApiPropertyOptional()
  @IsOptional()
  @Expose()
  updatedAt?: string;
}
