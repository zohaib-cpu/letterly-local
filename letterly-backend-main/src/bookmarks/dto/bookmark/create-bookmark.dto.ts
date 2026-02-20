import { IsNotEmpty, IsString, IsOptional, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
// import { BookmarkFolderDto } from '../bookmark-folder/bookmark-folder.dto';
import { BookmarkTypeDto } from '../bookmark-type/bookmark-type.dto';
import { BookmarkDto } from './bookmark.dto';

export class CreateBookmarkDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  bookmarkName: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  bookmark: string;

  @ApiProperty({ type: 'number', required: false })
  @IsInt()
  @IsOptional()
  bookmarkFolder?: BookmarkDto;

  @ApiProperty({ type: 'number', required: false })
  @IsInt()
  @IsOptional()
  bookmarkType?: BookmarkTypeDto;

  @ApiProperty({ type: 'number', required: false })
  @IsInt()
  @IsOptional()
  bookmarkRelationId?: number;

  @ApiProperty({ type: 'number', required: false })
  @IsInt()
  @IsOptional()
  order?: number;
}
