import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { User, UseUser } from '../../user/decorators/user.decorator';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';
import { PageDto } from '../../common/dto/page.dto';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { UserDto } from '../../user/dto/user.dto';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { ClassTopicService } from '../services/class-topic.service';
import { ClassTopicSearchAdminDto } from '../dto/class-topic/class-topic-search-admin.dto';
import { ClassTopicDto } from '../dto/class-topic/class-topic.dto';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Global Endpoints')
@Controller('class-topics')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class GlobalClassTopicController {
  constructor(private readonly classTopicService: ClassTopicService) {}

  @Get('admin')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiOperation({ summary: 'Get all class topics (lessons) for admin' })
  @ApiPaginatedResponse(ClassTopicDto)
  async findAllForAdmin(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: ClassTopicSearchAdminDto,
  ): Promise<PageDto<ClassTopicDto>> {
    return await this.classTopicService.findAll(
      organization,
      pageOptionsDto,
      null,
    );
  }
}
