import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';
import { PageOptionsDto } from '../../common/dto/page-options.dto';
import { PageDto } from '../../common/dto/page.dto';

import { OrganizationCategoryService } from '../services/organization-category.service';
import { OrganizationCategoryDto } from '../dto/organization-category/organization-category.dto';

@ApiTags('Organizations', 'Common')
@Controller('letterly-administrator/static/organization-categories')
export class OrganizationCategoryController {
  constructor(
    private readonly organizationCategoryService: OrganizationCategoryService,
  ) {}
  @Get()
  @ApiOperation({ summary: 'Get all organization categories' })
  @ApiPaginatedResponse(OrganizationCategoryDto)
  async findAll(
    @Query() pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<OrganizationCategoryDto>> {
    return this.organizationCategoryService.findAll(pageOptionsDto);
  }
}
