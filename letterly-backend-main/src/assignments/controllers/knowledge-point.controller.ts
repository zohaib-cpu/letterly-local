import {
  Controller,
  Get,
  Query,
  ClassSerializerInterceptor,
  UseGuards,
  UseInterceptors,
  Param,
  Post,
  Body,
  Delete,
  Patch,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiResponse,
} from '@nestjs/swagger';
import { PageDto } from '../../common/dto/page.dto';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { User, UseUser } from '../../user/decorators/user.decorator';
import { UserDto } from '../../user/dto/user.dto';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { KnowledgePointService } from '../services/knowledge-point/knowledge-point.service';
import { KnowledgePointDto } from '../dto/knowledge-point/knowledge-point.dto';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { FetchKnowledgePointDto } from '../dto/knowledge-point/fetch-knowledge-point.dto';
import { CreateKnowledgePointDto } from '../dto/knowledge-point/create-knowledge-point.dto';
import { UpdateKnowledgePointDto } from '../dto/knowledge-point/update-knowledge-point.dto';
@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Knowledge Points')
@Controller('knowledge-points')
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
export class KnowledgePointController {
  constructor(private readonly knowledgePointService: KnowledgePointService) {}

  @Get()
  @ApiOperation({ summary: 'Get all knowledge points' })
  @ApiPaginatedResponse(KnowledgePointDto)
  async findAll(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: FetchKnowledgePointDto,
  ): Promise<PageDto<KnowledgePointDto>> {
    return await this.knowledgePointService.adminFindAll(
      organization,
      pageOptionsDto,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a knowledge point by id' })
  @ApiResponse({
    status: 200,
    description: 'The knowledge point has been successfully retrieved.',
    type: KnowledgePointDto,
  })
  async findOne(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id') id: number,
  ): Promise<KnowledgePointDto> {
    return await this.knowledgePointService.findOne(organization, id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a knowledge point' })
  @ApiResponse({
    status: 201,
    description: 'The knowledge point has been successfully created.',
    type: KnowledgePointDto,
  })
  async create(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Body() createKnowledgePointDto: CreateKnowledgePointDto,
  ): Promise<KnowledgePointDto> {
    return await this.knowledgePointService.create(
      organization,
      createKnowledgePointDto,
    );
  }

  @Patch(':id')
  @ApiOperation({
    summary:
      'Update a knowledge point by id. If you do not pass any of the optional fields (organizationId, classId, classTopicId, assignmentId), KP owners will be removed.',
  })
  @ApiResponse({
    status: 200,
    description: 'The knowledge point has been successfully updated.',
    type: KnowledgePointDto,
  })
  async update(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id') id: number,
    @Body() updateKnowledgePointDto: UpdateKnowledgePointDto,
  ): Promise<KnowledgePointDto> {
    return await this.knowledgePointService.update(
      id,
      organization,
      updateKnowledgePointDto,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a knowledge point by id' })
  @ApiResponse({
    status: 204,
    description: 'The knowledge point has been successfully deleted.',
  })
  async remove(@Param('id') id: string): Promise<void> {
    return await this.knowledgePointService.remove(+id);
  }
}
