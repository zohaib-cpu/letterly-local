import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseInterceptors,
} from '@nestjs/common';
import {
  Organization,
  UseOrganization,
} from '../../../organizations/decorators/organization.decorator';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UserDto } from '../../dto/user.dto';
import { OnboardingService } from '../../services/onboarding/onboarding.service';
import { HouseholdService } from '../../services/household/household.service';
import { PageDto } from '../../../common/dto/page.dto';
import { ApiPaginatedResponse } from '../../../common/decorators/api-paginated-response.decorator';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { UserQuestionDto } from '../../dto/onboarding/user-question.dto';
import { UserQuestionService } from '../../services/user-question/user-question.service';
import { SearchUserQuestionDto } from '../../dto/onboarding/search-user-question.dto';
import { ConfirmSignUpDto } from '../../dto/onboarding/confirm-sign-up.dto';
import { StatusDto } from '../../../common/dto/status.dto';
import { ResendConfirmationCodeDto } from '../../dto/onboarding/resend-confirmation-code.dto';
import { UserDetailsByRegistrationCodeDto } from '../../dto/onboarding/user-details-by-registration-code.dto';
import { Throttle } from '@nestjs/throttler';
import { PostRegisterParentDto } from '../../dto/onboarding/post-register-parent.dto';
import { PostRegisterCoachDto } from '../../dto/onboarding/post-register-coach.dto';
import { PostRegisterStudentDto } from '../../dto/onboarding/post-register-student.dto';
import { PostRegisterLocalAdministratorDto } from '../../dto/onboarding/post-register-local-administrator.dto';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Onboarding')
@Controller('onboarding')
@UseOrganization()
export class OnboardingController {
  constructor(
    private readonly onboardingService: OnboardingService,
    private readonly householdService: HouseholdService,
    private readonly userQuestionService: UserQuestionService,
  ) {}

  @Get('questions')
  @ApiOperation({ summary: 'List questions' })
  @ApiPaginatedResponse(UserQuestionDto)
  async listQuestions(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: SearchUserQuestionDto,
  ): Promise<PageDto<UserQuestionDto>> {
    return await this.userQuestionService.findAll(organization, pageOptionsDto);
  }

  // Student related endpoints
  @Post('student')
  @ApiOperation({ summary: 'Create student' })
  @ApiResponse({
    status: 200,
    description: 'Create student',
    type: UserDto,
  })
  async createStudent(
    @Organization() organization: OrganizationDto,
    @Body() registerStudentDto: PostRegisterStudentDto,
  ): Promise<any> {
    return await this.onboardingService.createStudent(
      organization,
      registerStudentDto,
    );
  }

  // Parents related endpoints
  @Post('parent')
  @ApiOperation({ summary: 'Create parent' })
  @ApiResponse({
    status: 200,
    description: 'Create parent',
    type: UserDto,
  })
  async createParent(
    @Organization() organization: OrganizationDto,
    @Body() registerParentDto: PostRegisterParentDto,
  ): Promise<any> {
    return await this.onboardingService.createParent(
      organization,
      registerParentDto,
    );
  }

  // Coach related endpoints
  @Post('coach')
  @ApiOperation({ summary: 'Create coach' })
  @ApiResponse({
    status: 200,
    description: 'Create coach',
    type: UserDto,
  })
  async createCoach(
    @Organization() organization: OrganizationDto,
    @Body() registerCoachDto: PostRegisterCoachDto,
  ): Promise<any> {
    return await this.onboardingService.createCoach(
      organization,
      registerCoachDto,
    );
  }

  // Administrator related endpoints
  @Post('administrator')
  @ApiOperation({ summary: 'Create administrator' })
  @ApiResponse({
    status: 200,
    description: 'Create administrator',
    type: UserDto,
  })
  async createAdministrator(
    @Organization() organization: OrganizationDto,
    @Body() registerLocalAdministratorDto: PostRegisterLocalAdministratorDto,
  ): Promise<any> {
    return await this.onboardingService.createLocalAdministrator(
      organization,
      registerLocalAdministratorDto,
    );
  }

  // Resend confirmation code for email
  @Post('resend-confirmation-code-email')
  @ApiOperation({ summary: 'Resend confirmation code for email' })
  async resendConfirmationCodeEmail(
    @Organization() organization: OrganizationDto,
    @Body() resendConfirmationCodeDto: ResendConfirmationCodeDto,
  ): Promise<StatusDto> {
    return await this.onboardingService.resendConfirmationCodeEmail(
      organization,
      resendConfirmationCodeDto.username,
    );
  }

  // Resend confirmation code for phone
  @Post('resend-confirmation-code-phone')
  @ApiOperation({ summary: 'Resend confirmation code for phone' })
  async resendConfirmationCodePhone(
    @Organization() organization: OrganizationDto,
    @Body() resendConfirmationCodeDto: ResendConfirmationCodeDto,
  ): Promise<StatusDto> {
    return await this.onboardingService.resendConfirmationCodePhone(
      organization,
      resendConfirmationCodeDto.username,
    );
  }

  @Get('details-by-identity-code')
  @ApiOperation({ summary: 'Get details by identity code' })
  @ApiResponse({
    status: 200,
    description: 'Get details by identity code',
    type: UserDetailsByRegistrationCodeDto,
  })
  @Throttle({ default: { limit: 5, ttl: 15000 } })
  async getDetailsByIdentityCode(
    @Organization() organization: OrganizationDto,
    @Param('identityCode') identityCode: string,
  ): Promise<UserDetailsByRegistrationCodeDto> {
    return await this.onboardingService.detailsByIdentityCode(
      organization,
      identityCode,
    );
  }
}
