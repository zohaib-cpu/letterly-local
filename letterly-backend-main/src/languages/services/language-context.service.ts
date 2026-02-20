import { Injectable } from '@nestjs/common';
import { LanguageDto } from '../dto/language/language.dto';

@Injectable()
export class LanguageContext {
  private language: LanguageDto;

  setLanguage(language: LanguageDto) {
    this.language = language;
  }

  getLanguage(): LanguageDto {
    return this.language;
  }

  getCode(): LanguageDto['code'] {
    return this.language?.code;
  }

  getID(): LanguageDto['id'] {
    return this.language?.id;
  }
}
