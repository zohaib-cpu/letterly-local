import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UserType } from '../../../auth/decorators/user-type.decorator';
import { JwtGuard } from '../../../auth/guards/jwt.guard';
import { RolesGuard } from '../../../auth/guards/roles.guard';
import { UserReq } from '../../../auth/types/user-req.type';
import {
  Organization,
  UseOrganization,
} from '../../../organizations/decorators/organization.decorator';
import { USER_TYPE } from '../../constants/user-type.constant';
import { User, UseUser } from '../../decorators/user.decorator';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { ApiPaginatedResponse } from '../../../common/decorators/api-paginated-response.decorator';
import { UserAttributeService } from '../../services/user-attribute/user-attribute.service';
import { UserAttributeDto } from '../../dto/user-attribute/user-attribute.dto';
import { UserAttributeSearchDto } from '../../dto/user-attribute/user-attribute-search.dto';
import { CreateUserAttributeDto } from '../../dto/user-attribute/create-user-attribute.dto';
import { UpdateUserAttributeDto } from '../../dto/user-attribute/update-user-attribute.dto';
import { DeleteUserAttributeDto } from '../../dto/user-attribute/delete-user-attribute.dto';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Admin user attributes')
@Controller('users/attributes')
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
export class AdminUserAttributeController {
  constructor(private readonly userAttributeService: UserAttributeService) {}

  @Get()
  @ApiOperation({ summary: 'Get list of user attributes' })
  @ApiPaginatedResponse(UserAttributeDto)
  async findAll(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: UserAttributeSearchDto,
  ): Promise<PageDto<UserAttributeDto>> {
    return this.userAttributeService.findAll(organization, pageOptionsDto);
  }

  @Get(':attributeId')
  @ApiOperation({ summary: 'Get a user attribute' })
  @ApiResponse({
    status: 200,
    description: 'User attribute',
    type: UserAttributeDto,
  })
  @ApiQuery({
    name: 'userId',
    type: Number,
    required: true,
    description: 'User ID',
  })
  @ApiParam({
    name: 'attributeId',
    type: Number,
    required: true,
    description: 'Attribute ID',
  })
  async findOne(
    @Param('attributeId', ParseIntPipe) attributeId: number,
    @Query('userId', ParseIntPipe) userId: number,
    @Organization() organization: OrganizationDto,
  ) {
    return this.userAttributeService.findOne(attributeId, userId, organization);
  }

  @Post()
  @ApiOperation({ summary: 'Create a user attribute' })
  @ApiResponse({
    status: 201,
    description: 'User attribute created',
    type: UserAttributeDto,
  })
  async create(
    @Organization() organization: OrganizationDto,
    @Body() createUserAttributeDto: CreateUserAttributeDto,
  ) {
    return await this.userAttributeService.create(
      createUserAttributeDto,
      organization,
    );
  }

  @Patch()
  @ApiOperation({ summary: 'Update a user attribute' })
  @ApiResponse({
    status: 200,
    description: 'User attribute updated',
    type: UserAttributeDto,
  })
  async update(
    @Organization() organization: OrganizationDto,
    @Body() updateUserAttributeDto: UpdateUserAttributeDto,
  ) {
    return await this.userAttributeService.update(
      organization,
      updateUserAttributeDto,
    );
  }

  @Delete()
  @ApiResponse({
    status: 204,
    description: 'The user attribute has been successfully deleted.',
  })
  @ApiOperation({ summary: 'Delete a user attribute' })
  async deleteUserAttribute(
    @Organization() organization: OrganizationDto,
    @Body() deleteUserAttributeDto: DeleteUserAttributeDto,
  ): Promise<void> {
    return await this.userAttributeService.remove(
      deleteUserAttributeDto.userId,
      deleteUserAttributeDto.attributeId,
      organization,
    );
  }
}
