import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ProgramsService } from '../services/programs.service';
import { PageFetchWithSearchDto } from '../../common/dto/page-fetch-with-search.dto';
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ApiTags } from '@nestjs/swagger';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';
import { ProgramDto } from '../dto/program/program.dto';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { PageDto } from '../../common/dto/page.dto';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { CreateProgramDto } from '../dto/program/create-program.dto';
import { UpdateProgramDto } from '../dto/program/update-program.dto';

@ApiTags('Programs')
@UseGuards(RolesGuard)
@UserType([
  USER_TYPE.ADMINISTRATOR,
  USER_TYPE.SUPER_ADMINISTRATOR,
  USER_TYPE.LETTERLY_ADMINISTRATOR,
])
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@Controller('programs')
export class ProgramsController {
  constructor(private readonly programsService: ProgramsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all programs' })
  @ApiPaginatedResponse(ProgramDto)
  async findAll(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<ProgramDto>> {
    return await this.programsService.findAll(organization, pageOptionsDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a program' })
  @ApiResponse({
    status: 200,
    description: 'Program',
    type: ProgramDto,
  })
  async findOne(
    @Organization() organization: OrganizationDto,
    @Param('id') id: number,
  ) {
    return await this.programsService.findOne(organization, id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a program' })
  @ApiResponse({
    status: 201,
    description: 'Program',
    type: ProgramDto,
  })
  async create(
    @Organization() organization: OrganizationDto,
    @Body() createProgramDto: CreateProgramDto,
  ) {
    return await this.programsService.create(organization, createProgramDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a program' })
  @ApiResponse({
    status: 200,
    description: 'Program',
    type: ProgramDto,
  })
  async update(
    @Organization() organization: OrganizationDto,
    @Param('id') id: number,
    @Body() updateProgramDto: UpdateProgramDto,
  ) {
    return await this.programsService.update(
      organization,
      id,
      updateProgramDto,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a program' })
  @ApiResponse({
    status: 204,
    description: 'Program',
  })
  async delete(@Param('id') id: number) {
    return await this.programsService.remove(id);
  }
}
