import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { LanguageDto } from '../dto/language/language.dto';
import { LanguageService } from '../services/language.service';
import { LanguageContext } from '../services/language-context.service';

/** Fallback when language table is missing (e.g. migrations not run). */
const FALLBACK_LANGUAGE: LanguageDto = {
  id: 0,
  code: 'en',
  languageName: 'English',
  languageCode: 'en',
  applicationSupportsLanguage: true,
} as LanguageDto;

@Injectable()
export class LanguageMiddleware implements NestMiddleware {
  constructor(
    private languageService: LanguageService,
    private languageContext: LanguageContext,
  ) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const langCode = (req.headers['x-lang'] as string) || 'en';
    const language = await this.languageService.getLanguageByCode(langCode);

    if (language) {
      this.languageContext.setLanguage(language);
    } else {
      const defaultLanguage =
        await this.languageService.getLanguageByCode('en');
      this.languageContext.setLanguage(
        defaultLanguage ?? FALLBACK_LANGUAGE,
      );
    }

    next();
  }
}
