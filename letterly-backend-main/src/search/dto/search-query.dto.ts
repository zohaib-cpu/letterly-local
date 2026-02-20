import { IsEnum, IsOptional } from 'class-validator';
import { PageFetchWithSearchDto } from '../../common/dto/page-fetch-with-search.dto';
import { GLOBAL_SEARCH_FIELDS } from '../constants/filters.constant';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class SearchDto extends PageFetchWithSearchDto {
  @ApiPropertyOptional()
  @IsEnum(GLOBAL_SEARCH_FIELDS)
  @IsOptional()
  globalSearch?: GLOBAL_SEARCH_FIELDS;
}
