import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { CoachAndAdmins } from '../../auth/decorators/shared-user-type.decorator';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { ClassTopicDto } from '../../classes/dto/class-topic/class-topic.dto';
import { ClassDto } from '../../classes/dto/class/classes.dto';
import { ClassTopicService } from '../../classes/services/class-topic.service';
import { ClassService } from '../../classes/services/classes.service';
import { OrganizationService } from '../../organizations/services/organization.service';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UseUser } from '../../user/decorators/user.decorator';
import { FiltersAdminDto } from '../dto/filters-admin.dto';
import { FiltersDto } from '../dto/filters.dto';
import { FiltersService } from '../services/filters.service';
@ApiTags('Filters (enums)', 'Common')
@Controller('static/filters')
export class FiltersController {
  constructor(
    private readonly filtersService: FiltersService,
    private readonly organizationService: OrganizationService,
    private readonly classService: ClassService,
    private readonly classTopicService: ClassTopicService,
  ) {}

  @Get()
  @ApiResponse({
    status: 200,
    description: 'Get all enums',
    type: FiltersDto,
  })
  @ApiQuery({
    name: 'organization',
    type: String,
    required: false,
    example: 'test',
    description:
      'Organization slug (if empty, data that base on organization will return empty array)',
  })
  @UseUser()
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  async findAll(
    @Query('organization') organization?: string,
  ): Promise<FiltersDto> {
    const organizationEntity =
      await this.organizationService.findOneBySlug(organization);

    return this.filtersService.findAll(organizationEntity);
  }

  @Get('coach')
  @ApiResponse({
    status: 200,
    description: 'Get all enums',
    type: FiltersDto,
  })
  @ApiQuery({
    name: 'organization',
    type: String,
    required: false,
    example: 'test',
    description:
      'Organization slug (if empty, data that base on organization will return empty array)',
  })
  @ApiQuery({
    name: 'classId',
    type: Number,
    required: false,
    description: 'Class ID',
  })
  @ApiQuery({
    name: 'classTopicId',
    type: Number,
    required: false,
    description: 'Class Topic ID',
  })
  @CoachAndAdmins()
  @UseGuards(RolesGuard)
  @UseUser()
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  async findAllForCoach(
    @Query('organization') organization?: string,
    @Query('classId') classId?: number,
    @Query('classTopicId') classTopicId?: number,
  ): Promise<FiltersDto> {
    const organizationEntity =
      await this.organizationService.findOneBySlug(organization);

    let classEntity: ClassDto;
    let classTopicEntity: ClassTopicDto;

    if (classId) {
      classEntity = await this.classService.findOne(
        organizationEntity,
        classId,
      );

      if (classTopicId) {
        classTopicEntity = await this.classTopicService.findOne(
          organizationEntity,
          classEntity,
          classTopicId,
        );
      }
    }

    return this.filtersService.findAllForCoach(
      organizationEntity,
      classEntity,
      classTopicEntity,
    );
  }

  @Get('admin')
  @ApiResponse({
    status: 200,
    description: 'Get all enums',
    type: FiltersDto,
  })
  @ApiQuery({
    name: 'organization',
    type: String,
    required: false,
    example: 'test',
    description:
      'Organization slug (if empty, data that base on organization will return empty array)',
  })
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @UseGuards(RolesGuard)
  @UseUser()
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  async findAllForAdmin(
    @Query('organization') organization?: string,
    @Query('includeInactive') includeInactive?: string,
  ): Promise<FiltersAdminDto> {
    const organizationEntity =
      await this.organizationService.findOneBySlug(organization);

    return this.filtersService.findAllForAdmin(
      organizationEntity,
      includeInactive === 'true',
    );
  }
}
