import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { DocumentTypeService } from '../../services/document-type/document-type.service';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { DocumentTypeDto } from '../../dto/document-type/document-type.dto';
import { ApiPaginatedResponse } from '../../../common/decorators/api-paginated-response.decorator';
import { JwtGuard } from '../../../auth/guards/jwt.guard';
import { UseOrganization } from '../../../organizations/decorators/organization.decorator';
import { UseUser } from '../../../user/decorators/user.decorator';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Documents', 'Common')
@Controller('document-types')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class DocumentTypeController {
  constructor(private readonly documentTypeService: DocumentTypeService) {}

  @Get()
  @ApiOperation({ summary: 'Get all document types' })
  @ApiPaginatedResponse(DocumentTypeDto)
  async findAll(
    @Query() pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<DocumentTypeDto>> {
    return this.documentTypeService.findAll(pageOptionsDto);
  }
}
