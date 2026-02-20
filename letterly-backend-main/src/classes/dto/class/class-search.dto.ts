import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsOptional } from 'class-validator';
import { Transform } from 'class-transformer';
import { transformArrayFromString } from '../../../helpers/transform';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';
import { CLASS_SORT_TYPE } from '../../constants/class-sort.constant';

export class ClassSearchDto extends PageFetchWithSearchDto {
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
  archived?: boolean = null;

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  deleted?: boolean = null;

  @ApiProperty({
    required: false,
    enum: CLASS_SORT_TYPE,
    default: CLASS_SORT_TYPE.ORDER,
    enumName: 'CLASS_SORT_TYPE',
  })
  @IsEnum(CLASS_SORT_TYPE)
  @IsOptional()
  sortType?: CLASS_SORT_TYPE = CLASS_SORT_TYPE.ORDER;

  @ApiPropertyOptional({ type: [Number] })
  @IsOptional()
  @Transform(transformArrayFromString)
  courseId?: number[];
}
