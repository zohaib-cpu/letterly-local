import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseInterceptors,
  UseGuards,
  UploadedFiles,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiConsumes,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';
import { PageDto } from '../../common/dto/page.dto';
import { CreateOrganizationDto } from '../dto/organization/create-organization.dto';
import { OrganizationDto } from '../dto/organization/organization.dto';
import { UpdateOrganizationLetterlyAdminDto } from '../dto/organization/update-organization-letterly-admin.dto';
import { UpdateOrganizationAdminDto } from '../dto/organization/update-organization-admin.dto';
import { OrganizationService } from '../services/organization.service';
import { UseOrganization } from '../decorators/organization.decorator';
import { OrganizationSearchDto } from '../dto/organization/organization-search.dto';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { UseUser } from '../../user/decorators/user.decorator';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UserType } from '../../auth/decorators/user-type.decorator';

@ApiTags('Organizations')
@Controller('letterly-administrator/organizations')
@UseGuards(JwtGuard)
@UseUser()
@ApiBearerAuth()
export class OrganizationController {
  constructor(private readonly organizationService: OrganizationService) {}

  @Post()
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.LETTERLY_ADMINISTRATOR])
  @ApiOperation({ summary: 'Create a new organization' })
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'logo', maxCount: 1 },
      { name: 'favicon', maxCount: 1 },
      { name: 'banner', maxCount: 1 },
    ]),
  )
  @ApiConsumes('multipart/form-data')
  @ApiResponse({
    status: 201,
    description: 'The organization has been successfully created.',
    type: OrganizationDto,
  })
  async create(
    @Body() createOrganizationDto: CreateOrganizationDto,
    @UploadedFiles()
    files?: {
      logo?: Express.Multer.File[];
      favicon?: Express.Multer.File[];
      banner?: Express.Multer.File[];
    },
  ): Promise<OrganizationDto> {
    return await this.organizationService.create(
      createOrganizationDto,
      files?.logo?.[0],
      files?.favicon?.[0],
      files?.banner?.[0],
    );
  }

  @Get()
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.LETTERLY_ADMINISTRATOR])
  @ApiOperation({ summary: 'Get all organizations' })
  @ApiPaginatedResponse(OrganizationDto)
  async findAll(
    @Query() pageOptionsDto: OrganizationSearchDto,
  ): Promise<PageDto<OrganizationDto>> {
    return await this.organizationService.findAll(pageOptionsDto);
  }

  @Get(':id')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.LETTERLY_ADMINISTRATOR,
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
  ])
  @UseOrganization()
  @ApiOperation({ summary: 'Get a organization by id or slug' })
  @ApiResponse({
    status: 200,
    description: 'The found record',
    type: OrganizationDto,
  })
  async findOne(@Param('id') id: string): Promise<OrganizationDto> {
    // Check if the string contains only digits
    const isNumeric = /^\d+$/.test(id);
    const orgId = isNumeric ? +id : id;

    return this.organizationService.findOne(orgId);
  }

  @Patch('super-admin/:id')
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.LETTERLY_ADMINISTRATOR])
  @ApiOperation({ summary: 'Update a organization by letterly administrator' })
  @ApiResponse({
    status: 200,
    description: 'The organization has been successfully updated.',
    type: OrganizationDto,
  })
  @UseOrganization()
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'logo', maxCount: 1 },
      { name: 'favicon', maxCount: 1 },
      { name: 'banner', maxCount: 1 },
    ]),
  )
  @ApiConsumes('multipart/form-data')
  async updateByLetterlyAdmin(
    @Param('id') id: string,
    @Body()
    updateOrganizationDto: UpdateOrganizationLetterlyAdminDto,
    @UploadedFiles()
    files?: {
      logo?: Express.Multer.File[];
      favicon?: Express.Multer.File[];
      banner?: Express.Multer.File[];
    },
  ): Promise<OrganizationDto> {
    return this.organizationService.updateByLetterlyAdmin(
      +id,
      updateOrganizationDto,
      files?.logo?.[0],
      files?.favicon?.[0],
      files?.banner?.[0],
    );
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.LETTERLY_ADMINISTRATOR,
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
  ])
  @ApiOperation({ summary: 'Update a organization by admin / local admin' })
  @ApiResponse({
    status: 200,
    description: 'The organization has been successfully updated.',
    type: OrganizationDto,
  })
  @UseOrganization()
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'logo', maxCount: 1 },
      { name: 'favicon', maxCount: 1 },
      { name: 'banner', maxCount: 1 },
    ]),
  )
  @ApiConsumes('multipart/form-data')
  async updateAdmin(
    @Param('id') id: string,
    @Body()
    updateOrganizationDto: UpdateOrganizationAdminDto,
    @UploadedFiles()
    files?: {
      logo?: Express.Multer.File[];
      favicon?: Express.Multer.File[];
      banner?: Express.Multer.File[];
    },
  ): Promise<OrganizationDto> {
    return this.organizationService.updateAdmin(
      +id,
      updateOrganizationDto,
      files?.logo?.[0],
      files?.favicon?.[0],
      files?.banner?.[0],
    );
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.LETTERLY_ADMINISTRATOR])
  @UseOrganization()
  @ApiOperation({ summary: 'Delete a organization by letterly administrator' })
  @ApiResponse({
    status: 204,
    description: 'The organization has been successfully deleted.',
  })
  async remove(@Param('id') id: string): Promise<void> {
    return this.organizationService.remove(+id);
  }
}
