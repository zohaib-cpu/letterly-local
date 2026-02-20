import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { TimezoneService } from '../services/timezone.service';
import { TimeZoneDto } from '../dto/timezone.dto';
import { ApiPaginatedResponse } from '../decorators/api-paginated-response.decorator';
import { PageDto } from '../dto/page.dto';
import { TimezoneFetchWithSearchDto } from '../dto/timezone-fetch-with-search';

@ApiTags('Timezones', 'Common')
@Controller('static/timezones')
export class TimezoneController {
  constructor(private readonly timezoneService: TimezoneService) {}

  @Get()
  @ApiOperation({ summary: 'Get all timezones' })
  @ApiPaginatedResponse(TimeZoneDto)
  async findAll(
    @Query() pageOptionsDto: TimezoneFetchWithSearchDto,
  ): Promise<PageDto<TimeZoneDto>> {
    return this.timezoneService.findAll(pageOptionsDto);
  }
}
