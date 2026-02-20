import { Expose, Transform } from 'class-transformer';
import { PageFetchWithSearchDto } from '../page-fetch-with-search.dto';
import { IsBoolean, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { transformArrayFromString } from '../../../helpers/transform';

@Expose()
export class FilterCoachesDto extends PageFetchWithSearchDto {
  @ApiProperty({
    description: 'Include no coach',
    required: false,
  })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  includeNoCoach?: boolean = null;

  @ApiPropertyOptional({ type: [Number] })
  @IsOptional()
  @Transform(transformArrayFromString)
  classId?: number[];
}
