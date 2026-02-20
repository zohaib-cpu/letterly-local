import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CountryService } from '../services/country.service';
import { CountryDto } from '../dto/country.dto';
import { ApiPaginatedResponse } from '../decorators/api-paginated-response.decorator';
import { PageDto } from '../dto/page.dto';
import { PageFetchWithSearchDto } from '../dto/page-fetch-with-search.dto';

@ApiTags('Address lists', 'Common')
@Controller('static/countries')
export class CountryController {
  constructor(private readonly countryService: CountryService) {}

  @Get()
  @ApiOperation({ summary: 'Get all countries' })
  @ApiPaginatedResponse(CountryDto)
  async findAll(
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<CountryDto>> {
    return this.countryService.findAll(pageOptionsDto);
  }
}
