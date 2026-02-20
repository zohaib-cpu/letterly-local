import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsBoolean, IsOptional } from 'class-validator';

export class StatusDto {
  @Expose()
  @ApiProperty()
  @IsBoolean()
  public status: boolean;

  @Expose()
  @ApiProperty({
    required: false,
    description:
      'This is generic field (can be used for any additional information)',
  })
  @IsOptional()
  public details?: any;
}
