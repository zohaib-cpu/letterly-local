import { Expose, Transform } from 'class-transformer';
import { PageFetchWithSearchDto } from '../page-fetch-with-search.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';
import { transformArrayFromString } from '../../../helpers/transform';

@Expose()
export class FilterClassesDto extends PageFetchWithSearchDto {
  @ApiPropertyOptional({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  isTemplate?: boolean = null;

  @ApiPropertyOptional({ type: [Number] })
  @IsOptional()
  @Transform(transformArrayFromString)
  courseId?: number[];
}
