import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose, Type } from 'class-transformer';
import { BookmarkTypeDto } from '../bookmark-type/bookmark-type.dto';

@Exclude()
export class BookmarkDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  bookmarkName: string;

  @ApiProperty()
  @Expose()
  bookmark: string;

  @ApiProperty()
  @Expose()
  @Type(() => BookmarkTypeDto)
  bookmarkType: BookmarkTypeDto;

  @ApiProperty({ required: false })
  @Expose()
  @Type(() => BookmarkDto)
  bookmarks: BookmarkDto[];

  @ApiProperty({ type: 'number' })
  @Expose()
  bookmarkRelationId: number;

  @ApiProperty({ required: false })
  @Expose()
  order: number;
}
