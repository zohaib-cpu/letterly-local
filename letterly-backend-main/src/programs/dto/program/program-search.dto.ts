import { IsOptional } from 'class-validator';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { transformArrayFromString } from '../../../helpers/transform';

export class ProgramSearchDto extends PageFetchWithSearchDto {
  @ApiPropertyOptional({ required: false, type: Number, isArray: true })
  @IsOptional()
  @Transform(transformArrayFromString)
  languageId?: number[];
}
