import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserType } from '../../../auth/decorators/user-type.decorator';
import { JwtGuard } from '../../../auth/guards/jwt.guard';
import { RolesGuard } from '../../../auth/guards/roles.guard';
import { UserReq } from '../../../auth/types/user-req.type';
import { ApiPaginatedResponse } from '../../../common/decorators/api-paginated-response.decorator';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { UseOrganization } from '../../../organizations/decorators/organization.decorator';
import { USER_TYPE } from '../../constants/user-type.constant';
import { User, UseUser } from '../../decorators/user.decorator';
import { MyStudentsDto } from '../../dto/my-students.dto';
import { UserLinkService } from '../../services/user-link/user-link.service';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('My students')
@Controller('coach/my-students')
@UseGuards(RolesGuard)
@UserType([USER_TYPE.COACH])
@UseOrganization()
@ApiBearerAuth()
@UseUser()
@UseGuards(JwtGuard)
export class MyStudentController {
  constructor(private readonly userLinkService: UserLinkService) {}

  @Get()
  @ApiOperation({ summary: 'Get all my students' })
  @ApiPaginatedResponse(MyStudentsDto)
  async findMyStudents(
    @User() user: UserReq,
    @Query() pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<MyStudentsDto>> {
    return await this.userLinkService.findMyStudents(user.id, pageOptionsDto);
  }
}
