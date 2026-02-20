import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import { LanguageDto } from '../../../languages/dto/language/language.dto';
import { Expose, Type } from 'class-transformer';

export class BookmarkTypeDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  code: string;

  @ApiHideProperty()
  @Type(() => LanguageDto)
  language: LanguageDto;

  @Expose()
  @ApiProperty()
  bookmarkType: string;
}
