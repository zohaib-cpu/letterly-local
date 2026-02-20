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
import { KnowledgePointRelationDto } from '../dto/knowledge-point/knowledge-point-relation.dto';
import { KnowledgePointOwnerService } from '../services/knowledge-point/knowledge-point-owner.service';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { FetchKnowledgePointOwnerDto } from '../dto/knowledge-point/fetch-knowledge-point-owner.dto';
import { CreateKnowledgePointOwnerDto } from '../dto/knowledge-point/create-knowledge-point-owner.dto';
import { CopyKnowledgePointOwnersDto } from '../dto/knowledge-point/copy-knowledge-point-owners.dto';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Knowledge Point Owners')
@Controller('knowledge-point-owners')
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
export class KnowledgePointOwnerController {
  constructor(
    private readonly knowledgePointOwnerService: KnowledgePointOwnerService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all knowledge point owners' })
  @ApiPaginatedResponse(KnowledgePointRelationDto)
  async findAll(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: FetchKnowledgePointOwnerDto,
  ): Promise<PageDto<KnowledgePointRelationDto>> {
    return await this.knowledgePointOwnerService.adminFindAll(
      organization,
      pageOptionsDto,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a knowledge point owner by id' })
  @ApiResponse({
    status: 200,
    description: 'The knowledge point owner has been successfully retrieved.',
    type: KnowledgePointRelationDto,
  })
  async findOne(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id') id: string,
  ): Promise<KnowledgePointRelationDto> {
    return await this.knowledgePointOwnerService.findOne(organization, +id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a knowledge point owner' })
  @ApiResponse({
    status: 201,
    description: 'The knowledge point owner has been successfully created.',
    type: KnowledgePointRelationDto,
  })
  async create(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Body() createKnowledgePointOwnerDto: CreateKnowledgePointOwnerDto,
  ): Promise<boolean> {
    return await this.knowledgePointOwnerService.create(
      organization,
      createKnowledgePointOwnerDto,
    );
  }

  @Post('copy')
  @ApiOperation({
    summary:
      'Copy a knowledge point relations from organization, class, lesson or assignment',
  })
  @ApiResponse({
    status: 201,
    description: 'The knowledge point relations have been successfully copied.',
  })
  async copy(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Body() copyKnowledgePointOwnersDto: CopyKnowledgePointOwnersDto,
  ): Promise<boolean> {
    return await this.knowledgePointOwnerService.copy(
      organization,
      copyKnowledgePointOwnersDto,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a knowledge point by id' })
  @ApiResponse({
    status: 204,
    description: 'The knowledge point has been successfully deleted.',
  })
  async remove(@Param('id') id: number): Promise<void> {
    return await this.knowledgePointOwnerService.remove(id);
  }
}
