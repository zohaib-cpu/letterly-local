import { ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import { IsOptional } from 'class-validator';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';
import { transformArrayFromString } from '../../../helpers/transform';

@Expose()
export class CoachFetchDto extends PageFetchWithSearchDto {
  @ApiPropertyOptional({ type: [Number] })
  @IsOptional()
  @Transform(transformArrayFromString)
  classIds?: number[];

  @ApiPropertyOptional({ type: [Number] })
  @IsOptional()
  @Transform(transformArrayFromString)
  classId?: number[];
}
