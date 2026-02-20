import { Controller, Get, NotFoundException, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ConfigurationGlobalDto } from '../dto/configuration/configuration-global.dto';
import {
  UseOrganization,
  Organization,
} from '../decorators/organization.decorator';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { OrganizationService } from '../services/organization.service';
import { OrganizationDto } from '../dto/organization/organization.dto';
import { IsPublic } from '../../auth/decorators/is-public.decorator';

@ApiTags('Configurations')
@Controller('configuration')
@UseGuards(JwtGuard)
@UseOrganization()
@IsPublic()
export class ConfigurationGlobalController {
  constructor(private readonly organizationService: OrganizationService) {}

  @Get()
  @ApiOperation({ summary: 'Get a global configuration for organization' })
  @ApiResponse({
    status: 200,
    description: 'The found configuration',
    type: ConfigurationGlobalDto,
  })
  @ApiResponse({ status: 404, description: 'Configuration not found' })
  async findOne(
    @Organization() organization: OrganizationDto,
  ): Promise<ConfigurationGlobalDto> {
    if (!organization?.id) {
      throw new NotFoundException('Organization not found');
    }
    try {
      const organizationObject = await this.organizationService.findOne(
        +organization.id,
      );

      return {
        id: +organizationObject.id,
        colors: organizationObject.colors,
        css: organizationObject.css,
        logo: organizationObject.logo,
        favicon: organizationObject.favicon,
        banner: organizationObject.banner,
        videoMaxFileSize: organizationObject.videoMaxFileSize,
        documentMaxFileSize: organizationObject.documentMaxFileSize,
        frontendUrl: organizationObject.frontendUrl,
        organizationName: organizationObject.organizationName,
      };
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new NotFoundException(
        `Configuration for organization ID "${+organization.id}" not found`,
      );
    }
  }
}
