import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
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
import { SspProgramsService } from './programs/programs.service';
import { SspProgramDto } from './programs/dto/program.dto';
import { SearchProgramDto } from './programs/dto/search-program.dto';
import { SspCourseDto } from './courses/dto/course.dto';
import { SearchCourseDto } from './courses/dto/search-course.dto';
import { SspCourseService } from './courses/course.service';
import { SearchClassDto } from './classes/dto/search-class.dto';
import { SspClassDto } from './classes/dto/class.dto';
import { SspClassService } from './classes/classes.service';
import { SppStudentEnrollDto } from './enrollments/dto/student-enroll.dto';
import { SspEnrollmentsService } from './enrollments/enrollment.service';
import { StatusDto } from '../common/dto/status.dto';
import { User, UseUser } from '../user/decorators/user.decorator';
import { UserReq } from '../auth/types/user-req.type';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { USER_TYPE } from '../user/constants/user-type.constant';
import { UserType } from '../auth/decorators/user-type.decorator';
import { SspCreateUserDto } from './users/dto/create-user.dto';
import { SppUsersService } from './users/users.service';
import { SspUserDto } from './users/dto/user.dto';

@Controller('single-purchase-page')
@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Single Purchase Page')
export class SinglePurchasePageController {
  constructor(
    private readonly programsService: SspProgramsService,
    private readonly coursesService: SspCourseService,
    private readonly classesService: SspClassService,
    private readonly enrollmentsService: SspEnrollmentsService,
    private readonly usersService: SppUsersService,
  ) {}

  @Get('programs')
  @ApiResponse({ type: [SspProgramDto] })
  async getPrograms(
    @Query() searchDto: SearchProgramDto,
  ): Promise<SspProgramDto[]> {
    return await this.programsService.findAll(searchDto);
  }

  @Get('courses')
  @ApiResponse({ type: [SspCourseDto] })
  async getCourses(
    @Query() searchDto: SearchCourseDto,
  ): Promise<SspCourseDto[]> {
    return await this.coursesService.findAll(searchDto);
  }

  @Get('classes')
  @ApiResponse({ type: [SspClassDto] })
  async getClasses(@Query() searchDto: SearchClassDto): Promise<SspClassDto[]> {
    return await this.classesService.findAll(searchDto);
  }

  @Post('enroll')
  @ApiOperation({
    summary: 'Enroll student to course [endpoint for parent/guardian]',
  })
  @UserType([USER_TYPE.PARENT, USER_TYPE.GUARDIAN])
  @ApiBearerAuth()
  @UseGuards(JwtGuard)
  @UseUser()
  @ApiResponse({ type: StatusDto })
  async enroll(
    @User() user: UserReq,
    @Body() studentEnrollDto: SppStudentEnrollDto,
  ) {
    return await this.enrollmentsService.create({
      ...studentEnrollDto,
      parentId: user.id,
    });
  }

  @Post('users')
  @ApiOperation({
    summary: 'Create user',
  })
  @ApiResponse({ type: SspUserDto })
  async createUser(
    @Body() createUserDto: SspCreateUserDto,
  ): Promise<SspUserDto> {
    return await this.usersService.createUser(createUserDto);
  }
}
