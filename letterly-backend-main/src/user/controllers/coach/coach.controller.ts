import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UserType } from '../../../auth/decorators/user-type.decorator';
import { JwtGuard } from '../../../auth/guards/jwt.guard';
import { RolesGuard } from '../../../auth/guards/roles.guard';
import { UserReq } from '../../../auth/types/user-req.type';
import {
  Organization,
  UseOrganization,
} from '../../../organizations/decorators/organization.decorator';
import { USER_TYPE } from '../../constants/user-type.constant';
import { User, UseUser } from '../../decorators/user.decorator';
import { CoachFetchDto } from '../../dto/coach/coach-fetch.dto';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { CoachService } from '../../services/user/coach/coach.service';
import { AdminCoachDto } from '../../dto/coach/coach.dto';
import { CreateCoachDto } from '../../dto/coach/create-coach.dto';
import { UpdateCoachDto } from '../../dto/coach/update-coach.dto';
import { plainToInstance } from 'class-transformer';
import { ApiPaginatedResponse } from '../../../common/decorators/api-paginated-response.decorator';
import { PageDto } from '../../../common/dto/page.dto';
import { AdminCoachStudentDto } from '../../dto/coach/coach-student.dto';
import { CoachStudentFetchDto } from '../../dto/coach/coach-student-fetch.dto';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Admin coach')
@Controller('users/coach')
@UseGuards(RolesGuard)
@UserType([
  USER_TYPE.ADMINISTRATOR,
  USER_TYPE.SUPER_ADMINISTRATOR,
  USER_TYPE.LETTERLY_ADMINISTRATOR,
])
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class AdminCoachController {
  constructor(private readonly coachService: CoachService) {}

  @Get()
  @ApiOperation({ summary: 'Get all coaches' })
  async findCoaches(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: CoachFetchDto,
  ): Promise<any> {
    return await this.coachService.findAll(organization, pageOptionsDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a coach' })
  @ApiResponse({
    status: 200,
    description: 'Coach',
    type: AdminCoachDto,
  })
  async findOne(
    @Param('id') id: number,
    @Organization() organization: OrganizationDto,
  ) {
    return plainToInstance(
      AdminCoachDto,
      await this.coachService.findOne(Number(id), organization),
      {
        excludeExtraneousValues: true,
      },
    );
  }

  @Get(':id/students')
  @ApiOperation({ summary: 'Get list of students assigned to a coach' })
  @ApiPaginatedResponse(AdminCoachStudentDto)
  async findCoachStudents(
    @Param('id') id: number,
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: CoachStudentFetchDto,
  ): Promise<PageDto<AdminCoachStudentDto>> {
    return await this.coachService.findAllStudents(
      id,
      organization,
      pageOptionsDto,
    );
  }

  @Post()
  @ApiOperation({ summary: 'Create a coach' })
  @ApiResponse({
    status: 201,
    description: 'Coach created',
    type: AdminCoachDto,
  })
  async createCoach(
    @Body() createCoachDto: CreateCoachDto,
    @Organization() organization: OrganizationDto,
  ): Promise<AdminCoachDto> {
    return await this.coachService.create(organization, createCoachDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a coach' })
  @ApiResponse({
    status: 200,
    description: 'Coach updated',
    type: AdminCoachDto,
  })
  async updateCoach(
    @Organization() organization: OrganizationDto,
    @Param('id') id: number,
    @Body() updateCoachDto: UpdateCoachDto,
  ) {
    return await this.coachService.update(organization, id, updateCoachDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a coach' })
  @ApiResponse({
    status: 204,
    description: 'The coach has been successfully deleted.',
  })
  async deleteCoach(@Param('id') id: number): Promise<void> {
    return await this.coachService.remove(id);
  }
}
