import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateRubricNameDto {
  @Expose()
  @IsString()
  @ApiProperty()
  rubricName: string;

  @Expose()
  @IsInt()
  @ApiProperty()
  order: number;

  @Expose()
  @IsInt()
  @ApiProperty({ required: false })
  @IsOptional()
  languageId?: number;
}
