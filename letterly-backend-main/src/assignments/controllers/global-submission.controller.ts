import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { User, UseUser } from '../../user/decorators/user.decorator';
import { SubmissionService } from '../services/submission/submission.service';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';
import { PageDto } from '../../common/dto/page.dto';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { UserDto } from '../../user/dto/user.dto';
import { SubmissionSearchDto } from '../dto/submission/submission-search.dto';
import { SubmissionGlobalDto } from '../dto/submission/submission-global.dto';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Global Endpoints')
@Controller('submissions')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class GlobalSubmissionController {
  constructor(private readonly submissionService: SubmissionService) {}

  @Get()
  @ApiOperation({
    summary:
      'Get all submissions for admin, coach or student. The scope is based on the user type.',
  })
  @ApiPaginatedResponse(SubmissionGlobalDto)
  async findAll(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: SubmissionSearchDto,
  ): Promise<PageDto<SubmissionGlobalDto>> {
    return this.submissionService.findAll(organization, pageOptionsDto);
  }
}
