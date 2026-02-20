import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam } from '@nestjs/swagger';
import { StateProvinceService } from '../services/state-province.service';
import { StateProvinceDto } from '../dto/state-province.dto';
import { ApiPaginatedResponse } from '../decorators/api-paginated-response.decorator';
import { PageDto } from '../dto/page.dto';
import { PageFetchWithSearchDto } from '../dto/page-fetch-with-search.dto';

@ApiTags('Address lists', 'Common')
@Controller('static/countries/:countryId/state-provinces')
export class StateProvinceController {
  constructor(private readonly stateProvinceService: StateProvinceService) {}

  @Get()
  @ApiOperation({ summary: 'Get all state/provinces for a country' })
  @ApiPaginatedResponse(StateProvinceDto)
  @ApiParam({ name: 'countryId', type: 'number' })
  async findAll(
    @Param('countryId') countryId: number,
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<StateProvinceDto>> {
    return this.stateProvinceService.findAll(countryId, pageOptionsDto);
  }
}
