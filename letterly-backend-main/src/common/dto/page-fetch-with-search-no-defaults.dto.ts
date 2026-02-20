import { ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import {
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { PageOptionsNoDefaultsDto } from './page-options-no-defaults.dto';

@Expose()
export class PageFetchWithSearchNoDefaultsDto extends PageOptionsNoDefaultsDto {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  @Expose()
  @MinLength(2)
  @MaxLength(255)
  @Matches(/^[a-zA-Z0-9\s()\[\]\\+:,.!?/\-@+&"#']*$/, {
    message:
      'The search contains invalid characters, please contact the administrator.',
  })
  readonly search?: string;
}
