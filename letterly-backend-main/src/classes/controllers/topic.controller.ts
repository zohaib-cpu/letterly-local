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
import { TopicService } from '../services/topic.service';
import { CreateTopicDto } from '../dto/topic/create-topic.dto';
import { UpdateTopicDto } from '../dto/topic/update-topic.dto';
import { TopicDto } from '../dto/topic/topic.dto';
import { PageDto } from '../../common/dto/page.dto';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { User, UseUser } from '../../user/decorators/user.decorator';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { UserDto } from '../../user/dto/user.dto';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { PageFetchWithSearchDto } from '../../common/dto/page-fetch-with-search.dto';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Topics')
@Controller('topics')
@UseGuards(RolesGuard)
@UserType([
  USER_TYPE.ADMINISTRATOR,
  USER_TYPE.SUPER_ADMINISTRATOR,
  USER_TYPE.LETTERLY_ADMINISTRATOR,
])
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class TopicController {
  constructor(private readonly topicService: TopicService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new topic' })
  @ApiResponse({
    status: 201,
    description: 'The topic has been successfully created.',
    type: TopicDto,
  })
  create(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Body() createTopicDto: CreateTopicDto,
  ): Promise<TopicDto> {
    return this.topicService.create(organization, createTopicDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all topics' })
  @ApiPaginatedResponse(TopicDto)
  findAll(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<TopicDto>> {
    return this.topicService.findAll(organization, pageOptionsDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a topic by id' })
  @ApiResponse({ status: 200, description: 'The found record', type: TopicDto })
  findOne(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id') id: string,
  ): Promise<TopicDto> {
    return this.topicService.findOne(organization, +id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a topic' })
  @ApiResponse({
    status: 200,
    description: 'The topic has been successfully updated.',
    type: TopicDto,
  })
  update(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id') id: string,
    @Body() updateTopicDto: UpdateTopicDto,
  ): Promise<TopicDto> {
    return this.topicService.update(organization, +id, updateTopicDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a topic' })
  @ApiResponse({
    status: 204,
    description: 'The topic has been successfully deleted.',
  })
  remove(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id') id: string,
  ): Promise<void> {
    return this.topicService.remove(organization, +id);
  }
}
