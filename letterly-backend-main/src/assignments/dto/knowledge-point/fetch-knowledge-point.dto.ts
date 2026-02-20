import { IsOptional } from 'class-validator';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';
import { ApiProperty } from '@nestjs/swagger';
import { transformArrayFromString } from 'src/helpers/transform';
import { Transform } from 'class-transformer';

export class FetchKnowledgePointDto extends PageFetchWithSearchDto {
  @ApiProperty({ required: false, type: [Number], isArray: true })
  @IsOptional()
  @Transform(transformArrayFromString)
  knowledgePointClassificationId?: number[];
}
