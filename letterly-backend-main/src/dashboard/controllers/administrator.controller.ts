import {
  Controller,
  Get,
  UseGuards,
  UseInterceptors,
  ClassSerializerInterceptor,
} from '@nestjs/common';
import { AdministratorService } from '../services/administrator.service';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { UseUser } from '../../user/decorators/user.decorator';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { AdministratorDashboardDto } from '../dto/administrator-dashboard.dto';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Dashboard')
@Controller('dashboard')
@UseOrganization()
@UseGuards(RolesGuard)
@UserType([
  USER_TYPE.ADMINISTRATOR,
  USER_TYPE.SUPER_ADMINISTRATOR,
  USER_TYPE.LETTERLY_ADMINISTRATOR,
])
@UseUser()
@UseGuards(JwtGuard)
@ApiBearerAuth()
export class AdministratorController {
  constructor(private readonly administratorService: AdministratorService) {}

  @Get('administrator')
  @ApiOperation({ summary: 'Get dashboard data for letterly administrator' })
  @ApiResponse({
    status: 200,
    description: 'The dashboard data has been successfully retrieved.',
    type: AdministratorDashboardDto,
  })
  async getAdministratorDashboard(
    @Organization() organization: OrganizationDto,
  ): Promise<AdministratorDashboardDto> {
    return {
      ...(await this.administratorService.administratorDashboard(organization)),
      links: [
        {
          label: 'Rubrics',
          link: '/rubrics',
        },
        {
          label: 'Tags Management',
          link: '/document-tag-management',
        },
        {
          label: 'Knowledge Points',
          link: '/knowledge-points-management?activeTab=knowledge-points',
        },
        { label: 'User Management', link: '/all-users' },
        {
          label: 'Publications',
          link: '/activity-history?activeTab=waiting-for-publication',
        },
      ],
    };
  }
}
