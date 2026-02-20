import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import { IsBoolean, IsOptional } from 'class-validator';
import { PageFetchWithSearchDto } from './page-fetch-with-search.dto';

@Expose()
export class TimezoneFetchWithSearchDto extends PageFetchWithSearchDto {
  @ApiProperty({
    required: false,
    description:
      'If true, returns only common timezones. If false, returns full list of timezones.',
  })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  defaultTimezones?: boolean = null;

  constructor() {
    super();
  }
}
