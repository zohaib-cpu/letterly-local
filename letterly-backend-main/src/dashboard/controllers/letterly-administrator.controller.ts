import { Controller, Get, UseGuards } from '@nestjs/common';
import { AdministratorService } from '../services/administrator.service';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { UseUser } from '../../user/decorators/user.decorator';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { AdministratorDashboardDto } from '../dto/administrator-dashboard.dto';

@ApiTags('Dashboard')
@Controller('letterly-administrator/dashboard')
@UseGuards(RolesGuard)
@UserType([USER_TYPE.LETTERLY_ADMINISTRATOR])
@UseUser()
@UseGuards(JwtGuard)
@ApiBearerAuth()
export class LetterlyAdministratorController {
  constructor(private readonly administratorService: AdministratorService) {}

  @Get()
  @ApiOperation({ summary: 'Get dashboard data for letterly administrator' })
  @ApiResponse({
    status: 200,
    description: 'The dashboard data has been successfully retrieved.',
    type: AdministratorDashboardDto,
  })
  async getLetterlyAdministratorDashboard(): Promise<AdministratorDashboardDto> {
    return await this.administratorService.administratorDashboard();
  }
}
