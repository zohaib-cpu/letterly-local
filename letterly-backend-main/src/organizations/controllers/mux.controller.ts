import { Controller, Get, UseGuards, UseInterceptors, ClassSerializerInterceptor } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { UseOrganization, Organization } from '../decorators/organization.decorator';
import { UseUser } from '../../user/decorators/user.decorator';
import { OrganizationDto } from '../dto/organization/organization.dto';
import { OrganizationService } from '../services/organization.service';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Mux')
@Controller('mux')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class MuxController {
  constructor(
    private readonly organizationService: OrganizationService,
  ) {}

  @Get('signing-keys')
  @ApiOperation({ summary: 'Get Mux signing keys for JWT generation' })
  @ApiResponse({
    status: 200,
    description: 'Mux signing keys retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        keyId: { type: 'string' },
        keySecret: { type: 'string' },
      },
    },
  })
  async getSigningKeys(
    @Organization() organization: OrganizationDto,
  ): Promise<{ keyId: string; keySecret: string }> {
    return await this.organizationService.getSigningKeys(organization.id);
  }
}
