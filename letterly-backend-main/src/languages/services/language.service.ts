import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { Repository } from 'typeorm';
import { PageFetchWithSearchDto } from '../../common/dto/page-fetch-with-search.dto';
import { PageMetaDto } from '../../common/dto/page-meta.dto';
import { PageDto } from '../../common/dto/page.dto';
import { LanguageDto } from '../dto/language/language.dto';
import { Language } from '../entities/language.entity';

@Injectable()
export class LanguageService {
  private languageCache = new Map<string, LanguageDto | null>();

  constructor(
    @InjectRepository(Language)
    private languageRepository: Repository<Language>,
  ) {}

  async getSupportedLanguages(
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<LanguageDto>> {
    const queryBuilder = this.languageRepository.createQueryBuilder('language');

    queryBuilder.where('language.applicationSupportsLanguage = :supported', {
      supported: true,
    });

    if (pageOptionsDto.search) {
      queryBuilder.andWhere('language.languageName ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      LanguageDto,
      plainToInstance(LanguageDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async getLanguageByCode(code: string): Promise<LanguageDto | undefined> {
    // Check cache first
    if (this.languageCache.has(code)) {
      const cached = this.languageCache.get(code);
      return cached || undefined;
    }

    try {
      // Query database if not in cache
      const language = await this.languageRepository
        .createQueryBuilder('language')
        .where(
          '(language.languageCode = :code OR language.code = :code) AND language.applicationSupportsLanguage = :supported',
          { code, supported: true },
        )
        .limit(1)
        .getOne();

      // Cache the result (including null for not found)
      this.languageCache.set(code, language || null);

      return language;
    } catch {
      // Table may not exist yet (e.g. migrations not run). Cache null so we don't retry every request.
      this.languageCache.set(code, null);
      return undefined;
    }
  }
}
