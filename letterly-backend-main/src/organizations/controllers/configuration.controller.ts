import {
  Controller,
  Get,
  Put,
  Param,
  Body,
  ParseIntPipe,
  NotFoundException,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { ConfigurationService } from '../services/configuration.service';
import { UpdateConfigurationDto } from '../dto/configuration/update-configuration.dto';
import { ConfigurationDto } from '../dto/configuration/configuration.dto';
import {
  UseOrganization,
  Organization,
} from '../decorators/organization.decorator';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { UseUser } from '../../user/decorators/user.decorator';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UserType } from '../../auth/decorators/user-type.decorator';

@ApiTags('Organizations', 'Configurations')
@Controller('letterly-administrator/organizations/:organization/configurations')
@UseGuards(JwtGuard)
@UseOrganization()
@UseGuards(RolesGuard)
@UserType([USER_TYPE.LETTERLY_ADMINISTRATOR])
@UseUser()
@ApiBearerAuth()
export class ConfigurationController {
  constructor(private readonly configurationService: ConfigurationService) {}

  @Get()
  @ApiOperation({ summary: 'Get a configuration for organization' })
  @ApiResponse({
    status: 200,
    description: 'The found configuration',
    type: ConfigurationDto,
  })
  @ApiResponse({ status: 404, description: 'Configuration not found' })
  async findOne(@Organization() organization): Promise<ConfigurationDto> {
    try {
      return await this.configurationService.findOne(+organization.id);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new NotFoundException(
        `Configuration for organization ID "${+organization}" not found`,
      );
    }
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a configuration' })
  @ApiParam({ name: 'id', type: 'number', description: 'Configuration ID' })
  @ApiResponse({
    status: 200,
    description: 'The updated configuration',
    type: ConfigurationDto,
  })
  @ApiResponse({ status: 404, description: 'Configuration not found' })
  async update(
    @Organization() organization,
    @Param('id', ParseIntPipe) id: number,
    @Body() updateConfigurationDto: UpdateConfigurationDto,
  ): Promise<ConfigurationDto> {
    try {
      return await this.configurationService.update(
        +organization.id,
        +id,
        updateConfigurationDto,
      );
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new NotFoundException(`Configuration with ID "${id}" not found`);
    }
  }
}
