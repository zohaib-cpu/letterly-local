import { ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import { IsOptional, IsString, MaxLength } from 'class-validator';

@Expose()
export class SspSearchDto {
  @ApiPropertyOptional({
    description: 'The search query',
  })
  @IsString()
  @IsOptional()
  @Expose()
  @MaxLength(255)
  @Transform(({ value }) => {
    if (!value) return value;

    return value.replace(/[^a-zA-Z0-9\s()\[\]\\+:,.!?/\-@+&"#']/g, '');
  })
  readonly search?: string;
}
