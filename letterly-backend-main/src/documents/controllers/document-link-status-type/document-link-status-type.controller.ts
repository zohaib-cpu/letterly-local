import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { DocumentLinkStatusTypeService } from '../../services/document-link-status-type/document-link-status-type.service';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { DocumentLinkStatusTypeDto } from '../../dto/document-link-status-type/document-link-status-type.dto';
import { ApiPaginatedResponse } from '../../../common/decorators/api-paginated-response.decorator';

@ApiTags('Documents')
@Controller('document-link-status-types')
export class DocumentLinkStatusTypeController {
  constructor(
    private readonly documentLinkStatusTypeService: DocumentLinkStatusTypeService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all document link status types' })
  @ApiPaginatedResponse(DocumentLinkStatusTypeDto)
  async findAll(
    @Query() pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<DocumentLinkStatusTypeDto>> {
    return this.documentLinkStatusTypeService.findAll(pageOptionsDto);
  }
}
