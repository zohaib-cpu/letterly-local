import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';
import { PageDto } from '../../common/dto/page.dto';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UseUser, User } from '../../user/decorators/user.decorator';
import { UserDto } from '../../user/dto/user.dto';
import { ClassAssignmentCountsDto } from '../dto/class/class-assignment-counts.dto';
import { ClassSearchAdminDto } from '../dto/class/class-search-admin.dto';
import { ClassDto } from '../dto/class/classes.dto';
import { ClassService } from '../services/classes.service';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Global Endpoints')
@Controller('classes')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class GlobalClassesController {
  constructor(private readonly classService: ClassService) {}

  @Get('admin')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiOperation({ summary: 'Get all classes for admin' })
  @ApiPaginatedResponse(ClassDto)
  async findAllForAdmin(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: ClassSearchAdminDto,
  ): Promise<PageDto<ClassDto>> {
    return await this.classService.findAll(organization, pageOptionsDto);
  }

  @Get(':classId/assignment-counts')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiOperation({ summary: 'Get assignment counts by type for a class' })
  async getAssignmentCountsByType(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('classId', ParseIntPipe) classId: number,
  ): Promise<ClassAssignmentCountsDto> {
    return await this.classService.getAssignmentCountsByType(
      organization,
      classId,
    );
  }
}
