import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IsOptional } from 'class-validator';

export class EnumDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  @Type(() => Number)
  public id: number;

  @Expose()
  @ApiProperty()
  @IsOptional()
  public code?: string;

  @Expose()
  @ApiProperty()
  public name: string;

  @Expose()
  @ApiProperty()
  public display: string;
}
