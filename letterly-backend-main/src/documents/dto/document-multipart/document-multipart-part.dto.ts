import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class PartDto {
  @ApiProperty({ type: 'number' })
  @IsNumber()
  @Min(1)
  PartNumber: number;

  @ApiProperty({ type: 'string' })
  @IsString()
  @IsNotEmpty()
  ETag: string;
}
