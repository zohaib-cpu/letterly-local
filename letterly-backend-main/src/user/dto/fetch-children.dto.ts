import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';
import { PageFetchWithSearchDto } from '../../common/dto/page-fetch-with-search.dto';
import { Transform } from 'class-transformer';

export class FetchChildrenDto extends PageFetchWithSearchDto {
  @ApiPropertyOptional({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  includePendingRelations?: boolean = null;
}
