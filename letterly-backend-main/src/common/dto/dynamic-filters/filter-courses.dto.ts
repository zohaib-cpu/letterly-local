import { Expose, Transform } from 'class-transformer';
import { PageFetchWithSearchDto } from '../page-fetch-with-search.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';
import { transformArrayFromString } from '../../../helpers/transform';

@Expose()
export class FilterCoursesDto extends PageFetchWithSearchDto {
  @ApiPropertyOptional({ type: [Number] })
  @IsOptional()
  @Transform(transformArrayFromString)
  programId?: number[];
}
