import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { DocumentAccessPermissionService } from '../../services/document-access-permission/document-access-permission.service';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { DocumentAccessPermissionDto } from '../../dto/document-access-permission/document-access-permission.dto';
import { ApiPaginatedResponse } from '../../../common/decorators/api-paginated-response.decorator';

@ApiTags('Documents', 'Common')
@Controller('document-access-permissions')
export class DocumentAccessPermissionController {
  constructor(
    private readonly documentAccessPermissionService: DocumentAccessPermissionService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all document access permissions' })
  @ApiPaginatedResponse(DocumentAccessPermissionDto)
  async findAll(
    @Query() pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<DocumentAccessPermissionDto>> {
    return this.documentAccessPermissionService.findAll(pageOptionsDto);
  }
}
