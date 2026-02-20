import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam } from '@nestjs/swagger';
import { ApiPaginatedResponse } from '../decorators/api-paginated-response.decorator';
import { PageDto } from '../dto/page.dto';
import { PostalCodeService } from '../services/postal-code.service';
import { PostalCodeDto } from '../dto/postal-code.dto';
import { PageFetchWithSearchDto } from '../dto/page-fetch-with-search.dto';

@ApiTags('Address lists', 'Common')
@Controller(
  'static/countries/:countryId/state-provinces/:stateProvinceId/postal-codes',
)
export class PostalCodeController {
  constructor(private readonly postalCodeService: PostalCodeService) {}

  @Get()
  @ApiOperation({ summary: 'Get all cities' })
  @ApiPaginatedResponse(PostalCodeDto)
  @ApiParam({ name: 'countryId', type: 'number' })
  @ApiParam({ name: 'stateProvinceId', type: 'number' })
  async findAll(
    @Param('countryId') countryId: number,
    @Param('stateProvinceId') stateProvinceId: number,
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<PostalCodeDto>> {
    return this.postalCodeService.findAll(
      countryId,
      stateProvinceId,
      pageOptionsDto,
    );
  }
}
