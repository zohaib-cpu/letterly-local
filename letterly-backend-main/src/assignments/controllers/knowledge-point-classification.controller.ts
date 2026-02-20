import {
  Controller,
  Get,
  Query,
  ClassSerializerInterceptor,
  UseGuards,
  UseInterceptors,
  Post,
  Body,
  Param,
  Patch,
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
import { KnowledgePointClassificationDto } from '../dto/knowledge-point/knowledge-point-classification.dto';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { PageFetchWithSearchDto } from '../../common/dto/page-fetch-with-search.dto';
import { KnowledgePointClassificationService } from '../services/knowledge-point/knowledge-point-classification.service';
import { CreateKnowledgePointClassificationDto } from '../dto/knowledge-point/create-knowledge-point-classification.dto';
import { UpdateKnowledgePointClassificationDto } from '../dto/knowledge-point/update-knowledge-point-classification.dto';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Knowledge Point Classifications')
@Controller('knowledge-point-classifications')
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
export class KnowledgePointClassificationController {
  constructor(
    private readonly knowledgePointClassificationService: KnowledgePointClassificationService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all knowledge point classifications' })
  @ApiPaginatedResponse(KnowledgePointClassificationDto)
  async findAll(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<KnowledgePointClassificationDto>> {
    return await this.knowledgePointClassificationService.adminFindAllClassifications(
      organization,
      pageOptionsDto,
    );
  }

  @Post()
  @ApiOperation({ summary: 'Create a knowledge point classification' })
  @ApiResponse({
    status: 201,
    description:
      'The knowledge point classification has been successfully created.',
    type: KnowledgePointClassificationDto,
  })
  async create(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Body() createClassificationDto: CreateKnowledgePointClassificationDto,
  ): Promise<KnowledgePointClassificationDto> {
    return await this.knowledgePointClassificationService.create(
      organization,
      createClassificationDto,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a knowledge point classification by id' })
  @ApiResponse({
    status: 200,
    description:
      'The knowledge point classification has been successfully retrieved.',
    type: KnowledgePointClassificationDto,
  })
  async findOne(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id') id: number,
  ): Promise<KnowledgePointClassificationDto> {
    return await this.knowledgePointClassificationService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a knowledge point classification by id' })
  @ApiResponse({
    status: 200,
    description:
      'The knowledge point classification has been successfully updated.',
    type: KnowledgePointClassificationDto,
  })
  async update(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id') id: number,
    @Body() updateClassificationDto: UpdateKnowledgePointClassificationDto,
  ): Promise<KnowledgePointClassificationDto> {
    return await this.knowledgePointClassificationService.update(
      id,
      updateClassificationDto,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a knowledge point classification by id' })
  @ApiResponse({
    status: 204,
    description:
      'The knowledge point classification has been successfully deleted.',
  })
  async remove(@Param('id') id: string): Promise<void> {
    return await this.knowledgePointClassificationService.remove(+id);
  }
}
