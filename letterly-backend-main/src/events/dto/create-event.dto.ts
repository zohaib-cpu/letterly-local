import { IsNotEmpty, IsInt, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEventDto {
  @ApiProperty({ default: false })
  @IsBoolean()
  @IsOptional()
  processed?: boolean = false;

  @ApiProperty({ type: Number })
  @IsInt()
  @IsNotEmpty()
  eventRecordTypeId: number;

  @ApiProperty({ type: Number })
  @IsInt()
  @IsOptional()
  relatedRecordId: number;
}
