import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsOptional } from 'class-validator';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';
import { Transform } from 'class-transformer';
import { CLASS_TOPIC_SORT_TYPE } from '../../constants/class-topic-sort.constant';

export class ClassTopicSearchDto extends PageFetchWithSearchDto {
  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  active?: boolean = null;

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  closed?: boolean = null;

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  archive?: boolean = null;

  @ApiProperty({
    required: false,
    enum: CLASS_TOPIC_SORT_TYPE,
    default: CLASS_TOPIC_SORT_TYPE.ORDER,
    enumName: 'CLASS_TOPIC_SORT_TYPE',
  })
  @IsEnum(CLASS_TOPIC_SORT_TYPE)
  @IsOptional()
  sortType?: CLASS_TOPIC_SORT_TYPE = CLASS_TOPIC_SORT_TYPE.ORDER;
}
