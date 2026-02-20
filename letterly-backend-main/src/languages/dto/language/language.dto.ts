import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class LanguageDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @Expose()
  @ApiProperty()
  code: string;

  @Expose()
  @ApiProperty()
  languageName: string;

  @Expose()
  @ApiProperty()
  languageCode: string;

  @ApiProperty()
  applicationSupportsLanguage: boolean;
}
