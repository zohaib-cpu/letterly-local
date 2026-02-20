import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PublicationTypeService } from '../services/publication-type.service';
import { PublicationTypeDto } from '../dto/publication-type.dto';
import { PageOptionsDto } from '../../common/dto/page-options.dto';
import { PageDto } from '../../common/dto/page.dto';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';

@ApiTags('Publication Types', 'Common')
@Controller('static/publication-types')
export class PublicationTypeController {
  constructor(
    private readonly publicationTypeService: PublicationTypeService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all publication types' })
  @ApiPaginatedResponse(PublicationTypeDto)
  async findAll(
    @Query() pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<PublicationTypeDto>> {
    return this.publicationTypeService.findAll(pageOptionsDto);
  }
}
