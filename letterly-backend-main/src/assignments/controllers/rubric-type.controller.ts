import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ClassSerializerInterceptor,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { PageDto } from '../../common/dto/page.dto';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { User, UseUser } from '../../user/decorators/user.decorator';
import { UserDto } from '../../user/dto/user.dto';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { FetchRubricTypesDto } from '../dto/rubric/fetch-rubric-types.dto';
import { RubricTypeService } from '../services/rubric/rubric-type.service';
import { CreateRubricTypeDto } from '../dto/rubric/create-rubric-type.dto';
import { RubricTypeDto } from '../dto/rubric/rubric-type.dto';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { UpdateRubricTypeDto } from '../dto/rubric/update-rubric-type.dto';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Rubric Types')
@Controller('rubric-types')
@UseGuards(RolesGuard)
@UserType([
  USER_TYPE.ADMINISTRATOR,
  USER_TYPE.SUPER_ADMINISTRATOR,
  USER_TYPE.LETTERLY_ADMINISTRATOR,
])
@UseGuards(JwtGuard)
@ApiBearerAuth()
@UseUser()
@UseOrganization()
export class RubricTypeController {
  constructor(private readonly rubricTypeService: RubricTypeService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new rubric type' })
  @ApiResponse({
    status: 201,
    description: 'The rubric type has been successfully created.',
    type: RubricTypeDto,
  })
  async create(
    @User() user: UserDto,
    @Organization() organization: OrganizationDto,
    @Body() createRubricTypeDto: CreateRubricTypeDto,
  ): Promise<RubricTypeDto> {
    return this.rubricTypeService.create(organization, createRubricTypeDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all rubric types' })
  @ApiPaginatedResponse(RubricTypeDto)
  findAll(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: FetchRubricTypesDto,
  ): Promise<PageDto<RubricTypeDto>> {
    return this.rubricTypeService.findAll(organization, pageOptionsDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a rubric type by id' })
  @ApiResponse({
    status: 200,
    description: 'The found record',
    type: RubricTypeDto,
  })
  findOne(
    @User() user: UserDto,
    @Param('id') id: string,
    @Organization() organization: OrganizationDto,
  ): Promise<RubricTypeDto> {
    return this.rubricTypeService.findOne(organization, +id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a rubric type' })
  @ApiResponse({
    status: 200,
    description: 'The rubric type has been successfully updated.',
    type: RubricTypeDto,
  })
  async update(
    @User() user: UserDto,
    @Organization() organization: OrganizationDto,
    @Param('id') id: string,
    @Body() updateRubricTypeDto: UpdateRubricTypeDto,
  ): Promise<RubricTypeDto> {
    return this.rubricTypeService.update(
      organization,
      +id,
      updateRubricTypeDto,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a rubric type' })
  @ApiResponse({
    status: 204,
    description: 'The rubric type has been successfully deleted.',
  })
  remove(
    @User() user: UserDto,
    @Organization() organization: OrganizationDto,
    @Param('id') id: string,
  ): Promise<void> {
    return this.rubricTypeService.remove(organization, +id);
  }
}
