import { Controller, Get, Query } from '@nestjs/common';
import { LanguageService } from '../services/language.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { LanguageDto } from '../dto/language/language.dto';
import { PageFetchWithSearchDto } from '../../common/dto/page-fetch-with-search.dto';
import { PageDto } from '../../common/dto/page.dto';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';

@ApiTags('Languages', 'Common')
@Controller('static/languages')
export class LanguageController {
  constructor(private readonly languageService: LanguageService) {}

  @Get()
  @ApiOperation({ summary: 'List of supported languages' })
  @ApiPaginatedResponse(LanguageDto)
  async getSupportedLanguages(
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<LanguageDto>> {
    return this.languageService.getSupportedLanguages(pageOptionsDto);
  }
}
