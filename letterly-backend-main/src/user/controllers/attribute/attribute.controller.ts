import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UserType } from '../../../auth/decorators/user-type.decorator';
import { JwtGuard } from '../../../auth/guards/jwt.guard';
import { RolesGuard } from '../../../auth/guards/roles.guard';
import {
  Organization,
  UseOrganization,
} from '../../../organizations/decorators/organization.decorator';
import { USER_TYPE } from '../../constants/user-type.constant';
import { User, UseUser } from '../../decorators/user.decorator';
import { AttributeService } from '../../services/attribute/attribute.service';
import { ApiPaginatedResponse } from '../../../common/decorators/api-paginated-response.decorator';
import { UserReq } from '../../../auth/types/user-req.type';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';
import { AttributeDto } from '../../dto/attribute/attribute.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { CreateAttributeDto } from '../../dto/attribute/create-attribute.dto';
import { UpdateAttributeDto } from '../../dto/attribute/update-attribute.dto';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Attributes')
@Controller('attributes')
@UseGuards(RolesGuard)
@UserType([
  USER_TYPE.ADMINISTRATOR,
  USER_TYPE.SUPER_ADMINISTRATOR,
  USER_TYPE.LETTERLY_ADMINISTRATOR,
])
@UseOrganization()
@ApiBearerAuth()
@UseUser()
@UseGuards(JwtGuard)
export class UserAttributeController {
  constructor(private readonly attributeService: AttributeService) {}

  @Get()
  @ApiOperation({ summary: 'Get list of attributes' })
  @ApiPaginatedResponse(AttributeDto)
  async findUserAttributes(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<AttributeDto>> {
    return await this.attributeService.findAll(organization, pageOptionsDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an attribute' })
  @ApiResponse({
    status: 200,
    description: 'Attribute',
    type: AttributeDto,
  })
  async findAttributeById(
    @Param('id') id: number,
    @Organization() organization: OrganizationDto,
  ) {
    return await this.attributeService.findOne(id, organization);
  }

  @Post()
  @ApiOperation({ summary: 'Create an attribute' })
  @ApiResponse({
    status: 201,
    description: 'Attribute',
    type: AttributeDto,
  })
  async createAttribute(
    @Organization() organization: OrganizationDto,
    @Body() createAttributeDto: CreateAttributeDto,
  ) {
    return await this.attributeService.create(createAttributeDto, organization);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an attribute' })
  @ApiResponse({
    status: 200,
    description: 'Attribute',
    type: AttributeDto,
  })
  async updateAttribute(
    @Param('id') id: number,
    @Body() updateAttributeDto: UpdateAttributeDto,
    @Organization() organization: OrganizationDto,
  ) {
    return await this.attributeService.update(
      id,
      organization,
      updateAttributeDto,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an attribute' })
  @ApiResponse({
    status: 204,
    description: 'Attribute deleted',
  })
  async deleteAttribute(
    @Param('id') id: number,
    @Organization() organization: OrganizationDto,
  ) {
    return await this.attributeService.remove(id, organization);
  }
}
