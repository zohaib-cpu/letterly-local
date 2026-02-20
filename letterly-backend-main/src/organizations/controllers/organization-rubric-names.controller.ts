import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';
import { PageDto } from '../../common/dto/page.dto';

import { PageFetchWithSearchDto } from '../../common/dto/page-fetch-with-search.dto';
import { RubricNameDto } from '../../assignments/dto/rubric/rubric-name.dto';
import { RubricNameService } from '../../assignments/services/rubric/rubric-name.service';

@ApiTags('Organizations', 'Common')
@Controller('letterly-administrator/static/organization-rubric-names')
export class OrganizationRubricNamesController {
  constructor(private readonly rubricNameService: RubricNameService) {}
  @Get()
  @ApiOperation({
    summary: 'Get all global rubric names available for all organizations',
  })
  @ApiPaginatedResponse(RubricNameDto)
  findAll(
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<RubricNameDto>> {
    return this.rubricNameService.findAllGlobalRubricNames(pageOptionsDto);
  }
}
