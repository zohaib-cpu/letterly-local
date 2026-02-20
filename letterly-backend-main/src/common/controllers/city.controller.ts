import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam } from '@nestjs/swagger';
import { ApiPaginatedResponse } from '../decorators/api-paginated-response.decorator';
import { PageDto } from '../dto/page.dto';
import { CityService } from '../services/city.service';
import { CityDto } from '../dto/city.dto';
import { PageFetchWithSearchDto } from '../dto/page-fetch-with-search.dto';

@ApiTags('Address lists', 'Common')
@Controller(
  'static/countries/:countryId/state-provinces/:stateProvinceId/cities',
)
export class CityController {
  constructor(private readonly cityService: CityService) {}

  @Get()
  @ApiOperation({ summary: 'Get all cities' })
  @ApiPaginatedResponse(CityDto)
  @ApiParam({ name: 'countryId', type: 'number' })
  @ApiParam({ name: 'stateProvinceId', type: 'number' })
  async findAll(
    @Param('countryId') countryId: number,
    @Param('stateProvinceId') stateProvinceId: number,
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<CityDto>> {
    return this.cityService.findAll(countryId, stateProvinceId, pageOptionsDto);
  }
}
