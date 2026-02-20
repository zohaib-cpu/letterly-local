import { ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsNumber, IsOptional, Min } from 'class-validator';
import { PageFetchWithSearchDto } from './page-fetch-with-search.dto';

@Expose()
export class PageFetchWithParentDto extends PageFetchWithSearchDto {
  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  @Expose()
  @Min(1)
  readonly parent?: number = undefined;

  constructor() {
    super();
  }
}
