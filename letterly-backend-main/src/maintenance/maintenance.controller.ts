import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { MaintenanceService } from './maintenance.service';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { UseOrganization } from '../organizations/decorators/organization.decorator';
import { UseUser } from '../user/decorators/user.decorator';

@Controller('static/maintenance')
@ApiTags('Maintenance')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class MaintenanceController {
  constructor(private readonly maintenanceService: MaintenanceService) {}

  @Post('email')
  @ApiOperation({ summary: 'Send a test email' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        email: { type: 'string', example: 'test@example.com' },
        name: { type: 'string', example: 'John Doe' },
        subject: { type: 'string', example: 'Test Email' },
        content: { type: 'string', example: 'This is a test email' },
      },
    },
  })
  async emailTest(
    @Body()
    body: {
      email: string;
      name: string;
      subject: string;
      content: string;
    },
  ) {
    return this.maintenanceService.email(
      body.email,
      body.name,
      body.subject,
      body.content,
    );
  }
}
