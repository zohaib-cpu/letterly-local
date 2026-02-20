import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsOptional } from 'class-validator';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';

export class BookmarkSearchDto extends PageFetchWithSearchDto {
  @ApiProperty({ required: false })
  @IsInt()
  @IsOptional()
  bookmarkFolder?: number;
}
