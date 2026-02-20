import { ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import { IsOptional, IsString, MaxLength } from 'class-validator';
import { PageOptionsDto } from './page-options.dto';

@Expose()
export class PageFetchWithSearchDto extends PageOptionsDto {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  @Expose()
  @MaxLength(255)
  @Transform(({ value }) => {
    if (!value) return value;
    // Sanitize the search string to only allow characters that are safe for PostgreSQL search queries
    // Allow more characters for better search functionality while maintaining security
    return value.replace(/[^a-zA-Z0-9_\s()\[\]\\+:,.!?/\-@+&"#'%]/g, '');
  })
  readonly search?: string;
}
