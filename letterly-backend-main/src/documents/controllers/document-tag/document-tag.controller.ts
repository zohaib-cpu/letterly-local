import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  Param,
  UseGuards,
  UseInterceptors,
  Post,
  Body,
  Delete,
  Patch,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiParam,
  ApiResponse,
  ApiQuery,
} from '@nestjs/swagger';
import { DocumentTagService } from '../../services/document-tag/document-tag.service';
import { DocumentTagTypeDto } from '../../dto/document-tag-type/document-tag-type.dto';
import { DocumentTagDto } from '../../dto/document-tag/document-tag.dto';
import { JwtGuard } from '../../../auth/guards/jwt.guard';
import {
  Organization,
  UseOrganization,
} from '../../../organizations/decorators/organization.decorator';
import { UseUser } from '../../../user/decorators/user.decorator';
import { CreateDocumentTagTypeDto } from '../../dto/document-tag-type/create-document-tag-type.dto';
import { RolesGuard } from '../../../auth/guards/roles.guard';
import { USER_TYPE } from '../../../user/constants/user-type.constant';
import { UserType } from '../../../auth/decorators/user-type.decorator';
import { DocumentTagTypeService } from '../../services/document-tag-type/document-tag-type.service';
import { DocumentTagAttributeDataTypeService } from '../../services/document-tag-attribute-data-type/document-tag-attribute-data-type.service';
import { DocumentTagFieldTypeService } from '../../services/document-tag-field-type/document-tag-field-type.service';
import { DocumentTagKeywordTypeService } from '../../services/document-tag-keyword-type/document-tag-keyword-type.service';
import { DocumentTagTypeScopeService } from '../../services/document-tag-type-scope/document-tag-type-scope.service';
import { DocumentTagFieldTypeDto } from '../../dto/document-tag-field-type/document-tag-field-type.dto';
import { DocumentTagAttributeDataTypeDto } from '../../dto/document-tag-attribute-data-type/document-tag-attribute-data-type.dto';
import { DocumentTagKeywordTypeDto } from '../../dto/document-tag-keyword-type/document-tag-keyword-type.dto';
import { DocumentTagTypeScopeDto } from '../../dto/document-tag-type-scope/document-tag-type-scope.dto';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { ApiPaginatedResponse } from '../../../common/decorators/api-paginated-response.decorator';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Documents')
@Controller('document-tags')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class DocumentTagController {
  constructor(
    private readonly documentTagService: DocumentTagService,
    private readonly documentTagTypeService: DocumentTagTypeService,
    private readonly documentTagFieldTypeService: DocumentTagFieldTypeService,
    private readonly documentTagAttributeDataTypeService: DocumentTagAttributeDataTypeService,
    private readonly documentTagKeywordTypeService: DocumentTagKeywordTypeService,
    private readonly documentTagTypeScopeService: DocumentTagTypeScopeService,
  ) {}

  // Document Tag Type endpoints
  @Get('types')
  @ApiOperation({ summary: 'Get all document tag types' })
  @ApiPaginatedResponse(DocumentTagTypeDto)
  async findAllTypes(
    @Query() pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<DocumentTagTypeDto>> {
    return this.documentTagTypeService.findAll(pageOptionsDto);
  }

  @Post('types')
  @ApiOperation({ summary: 'Create a new document tag type' })
  @ApiResponse({
    status: 201,
    description: 'The document tag type has been successfully created.',
    type: DocumentTagTypeDto,
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async createType(
    @Body() createDocumentTagTypeDto: CreateDocumentTagTypeDto,
  ): Promise<DocumentTagTypeDto> {
    return this.documentTagTypeService.create(createDocumentTagTypeDto);
  }

  @Patch('types/:id')
  @ApiOperation({ summary: 'Update a document tag type' })
  @ApiResponse({
    status: 200,
    description: 'The document tag type has been successfully updated.',
    type: DocumentTagTypeDto,
  })
  @ApiParam({
    name: 'id',
    description: 'Document Tag Type ID',
    example: '1',
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async updateType(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDocumentTagTypeDto: CreateDocumentTagTypeDto,
  ): Promise<DocumentTagTypeDto> {
    return this.documentTagTypeService.update(id, updateDocumentTagTypeDto);
  }

  @Delete('types/:id')
  @ApiOperation({ summary: 'Delete a document tag type' })
  @ApiResponse({
    status: 204,
    description: 'The document tag type has been successfully deleted.',
  })
  @ApiParam({
    name: 'id',
    description: 'Document Tag Type ID',
    example: '1',
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async removeType(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.documentTagTypeService.delete(id);
  }

  @Get('static/field-types')
  @ApiOperation({ summary: 'Get all field types' })
  @ApiPaginatedResponse(DocumentTagFieldTypeDto)
  async findAllFieldTypes(
    @Query() pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<DocumentTagFieldTypeDto>> {
    return this.documentTagFieldTypeService.findAll(pageOptionsDto);
  }

  @Get('static/attribute-data-types')
  @ApiOperation({ summary: 'Get all attribute data types' })
  @ApiPaginatedResponse(DocumentTagAttributeDataTypeDto)
  async findAllAttributeDataTypes(
    @Query() pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<DocumentTagAttributeDataTypeDto>> {
    return this.documentTagAttributeDataTypeService.findAll(pageOptionsDto);
  }

  @Get('static/keyword-types')
  @ApiOperation({ summary: 'Get all keyword types' })
  @ApiPaginatedResponse(DocumentTagKeywordTypeDto)
  async findAllKeywordTypes(
    @Query() pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<DocumentTagKeywordTypeDto>> {
    return this.documentTagKeywordTypeService.findAll(pageOptionsDto);
  }

  @Get('static/type-scopes')
  @ApiOperation({ summary: 'Get all document tag type scopes' })
  @ApiPaginatedResponse(DocumentTagTypeScopeDto)
  async findAllTypeScopes(
    @Query() pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<DocumentTagTypeScopeDto>> {
    return this.documentTagTypeScopeService.findAll(pageOptionsDto);
  }

  // Document Tag endpoints
  @Get(':id')
  @ApiOperation({
    summary: 'Get all document tags by owner ID and document link type',
  })
  @ApiParam({
    name: 'id',
    description: 'Owner ID',
    example: '1',
  })
  @ApiQuery({
    name: 'documentLinkIdTypeId',
    description: 'Document Link ID Type',
    example: '1',
  })
  async findAllByOwnerId(
    @Organization() organization: OrganizationDto,
    @Param('id') id: string,
    @Query('documentLinkIdTypeId') documentLinkIdTypeId: string,
  ): Promise<DocumentTagDto[]> {
    return this.documentTagService.findAllByOwner(
      organization,
      +id,
      +documentLinkIdTypeId,
    );
  }
}
