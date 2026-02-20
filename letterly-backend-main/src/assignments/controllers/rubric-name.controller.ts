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
  ApiParam,
} from '@nestjs/swagger';
import { RubricNameService } from '../services/rubric/rubric-name.service';
import { CreateRubricNameDto } from '../dto/rubric/create-rubric-name.dto';
import { UpdateRubricNameDto } from '../dto/rubric/update-rubric-name.dto';
import { RubricNameDto } from '../dto/rubric/rubric-name.dto';
import { PageDto } from '../../common/dto/page.dto';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { User, UseUser } from '../../user/decorators/user.decorator';
import { UserDto } from '../../user/dto/user.dto';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { PageFetchWithSearchDto } from '../../common/dto/page-fetch-with-search.dto';
import { RUBRIC_NAME_OBJECT_TYPE } from '../constants/rubric-name-object-type.constant';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Rubric Names')
@Controller('rubric-names')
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
export class RubricNameController {
  constructor(private readonly rubricNameService: RubricNameService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new rubric name' })
  @ApiResponse({
    status: 201,
    description: 'The rubric name has been successfully created.',
    type: RubricNameDto,
  })
  create(
    @User() user: UserDto,
    @Organization() organization: OrganizationDto,
    @Body() createRubricNameDto: CreateRubricNameDto,
  ): Promise<RubricNameDto> {
    return this.rubricNameService.create(organization, createRubricNameDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all rubric names' })
  @ApiPaginatedResponse(RubricNameDto)
  findAll(
    @User() user: UserDto,
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<RubricNameDto>> {
    return this.rubricNameService.findAll(organization, pageOptionsDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a rubric name by id' })
  @ApiResponse({
    status: 200,
    description: 'The found record',
    type: RubricNameDto,
  })
  findOne(
    @User() user: UserDto,
    @Organization() organization: OrganizationDto,
    @Param('id') id: string,
  ): Promise<RubricNameDto> {
    return this.rubricNameService.findOne(organization, +id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a rubric name' })
  @ApiResponse({
    status: 200,
    description: 'The rubric name has been successfully updated.',
    type: RubricNameDto,
  })
  update(
    @User() user: UserDto,
    @Organization() organization: OrganizationDto,
    @Param('id') id: string,
    @Body() updateRubricNameDto: UpdateRubricNameDto,
  ): Promise<RubricNameDto> {
    return this.rubricNameService.update(
      organization,
      +id,
      updateRubricNameDto,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a rubric name' })
  @ApiResponse({
    status: 204,
    description: 'The rubric name has been successfully deleted.',
  })
  remove(
    @User() user: UserDto,
    @Organization() organization: OrganizationDto,
    @Param('id') id: string,
  ): Promise<void> {
    return this.rubricNameService.remove(organization, +id);
  }

  @Get('by-object/:objectType/:objectId')
  @ApiOperation({ summary: 'Get rubric name by object type and ID' })
  @ApiParam({
    name: 'objectType',
    enum: RUBRIC_NAME_OBJECT_TYPE,
    description: 'Type of the object',
  })
  @ApiParam({
    name: 'objectId',
    type: 'number',
    description: 'ID of the object',
  })
  async getRubricNameByObject(
    @Param('objectType') objectType: RUBRIC_NAME_OBJECT_TYPE,
    @Organization() organization: OrganizationDto,
    @Param('objectId') objectId: number,
  ) {
    return this.rubricNameService.findRubricNameByObjectType(
      objectType,
      objectId,
    );
  }
}
