import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsNumber, ValidateNested } from 'class-validator';

class BookmarkOrderItem {
  @ApiProperty({ type: 'number' })
  @IsNumber()
  id: number;

  @ApiProperty({ type: 'number' })
  @IsNumber()
  order: number;
}

export class ReorderBookmarksDto {
  @ApiProperty({ type: [BookmarkOrderItem] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => BookmarkOrderItem)
  bookmarks: BookmarkOrderItem[];
}
