import {
  BadRequestException,
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { GetUserCoursesDto } from 'src/user/dto/get-user-courses.dto';
import { UserCourseService } from 'src/user/services/user-course/user-course.service';
import { IsPublic } from '../../../auth/decorators/is-public.decorator';
import { JwtGuard } from '../../../auth/guards/jwt.guard';
import { UserReq } from '../../../auth/types/user-req.type';
import { PageDto } from '../../../common/dto/page.dto';
import { StatusDto } from '../../../common/dto/status.dto';
import {
  Organization,
  UseOrganization,
} from '../../../organizations/decorators/organization.decorator';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { User, UseUser } from '../../decorators/user.decorator';
import { CoachDto } from '../../dto/coach.dto';
import { ChangeEmailDto } from '../../dto/change-email.dto';
import { ChangePasswordDto } from '../../dto/change-password.dto';
import { ChangePhoneDto } from '../../dto/change-phone.dto';
import { ConfirmChangeEmailDto } from '../../dto/confirm-change-email.dto';
import { ConfirmChangePhoneDto } from '../../dto/confirm-change-phone.dto';
import { ConfirmResetPasswordDto } from '../../dto/confirm-reset-password.dto';
import { CreateUserGuardianDto } from '../../dto/create-user-guardian.dto';
import { GetCoachDto } from '../../dto/get-coach.dto';
import { GetStudentCoachesDto } from '../../dto/get-student-coaches.dto';
import { GetUserDto } from '../../dto/get-user.dto';
import { UserGuardianDto } from '../../dto/guardian.dto';
import { ResetPasswordDto } from '../../dto/reset-password.dto';
import { UpdateUserGuardianDto } from '../../dto/update-user-guardian.dto';
import { UpdateUserDto } from '../../dto/update-user.dto';
import { UserPaymentDto } from '../../dto/user-payment.dto';
import { UserDto } from '../../dto/user.dto';
import { UserGuardianService } from '../../services/user/user-guardian.service';
import { UserService } from '../../services/user/user.service';
import { getStaticUserId } from '../../../helpers/user';
import { UserBillingDto } from '../../dto/user-billing.dto';
import { GetUserBillingDto } from '../../dto/get-billing.dto';
import { UserLinkService } from '../../services/user-link/user-link.service';
import { ConfirmAccountLostPasswordDto } from '../../dto/confirm-account-lost-password.dto';
import { FetchEffectiveCoachesDto } from '../../dto/fetch-effective-coaches.dto';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Users')
@Controller('users')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly userCourseService: UserCourseService,
    private readonly userGuardianService: UserGuardianService,
    private readonly userLinkService: UserLinkService,
  ) {}

  @Get('profile')
  @ApiResponse({
    status: 200,
    description: 'Get user profile',
    type: GetUserDto,
  })
  async findOne(@User() user: UserReq): Promise<GetUserDto> {
    if (user?.studentId) {
      return await this.userService.findOne(
        Number(user?.studentId),
        user.organization,
        false,
      );
    } else {
      return await this.userService.findOne(user.cognitoId, user.organization);
    }
  }

  @Post('link-google')
  @ApiOperation({ summary: 'Link Google account' })
  @ApiResponse({
    status: 200,
    description: 'Link Google account',
    type: StatusDto,
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        googleToken: { type: 'string' },
      },
    },
  })
  async linkGoogleAccount(
    @User() user: UserReq,
    @Body() body: { googleToken: string },
  ) {
    return await this.userService.linkGoogleAccount(
      user.cognitoId,
      body.googleToken,
      user.accessToken,
    );
  }

  @Post('unlink-google')
  @ApiOperation({ summary: 'Unlink Google account' })
  @ApiResponse({
    status: 200,
    description: 'Unlink Google account',
    type: StatusDto,
  })
  async unlinkGoogleAccount(@User() user: UserReq) {
    const googleUser = await this.userService.findOne(user.sub);

    if (!googleUser) {
      throw new BadRequestException('User not found');
    }

    if (!googleUser.googleUserId) {
      throw new BadRequestException('Google account not linked');
    }

    return await this.userService.unlinkGoogleAccount(
      user.cognitoId,
      googleUser.googleUserId,
      user.accessToken,
    );
  }

  @Get('profile/coach')
  @ApiResponse({
    status: 200,
    description: 'Get coach assigned to the profile',
    type: GetCoachDto,
  })
  @ApiOperation({
    summary: 'Get user assigned coach',
  })
  async findCoach(
    @User() user: UserReq,
  ): Promise<CoachDto | Record<string, never>> {
    if (user?.studentId) {
      return await this.userService.findCoach(
        Number(user?.studentId),
        user.organization,
        false,
      );
    } else {
      return await this.userService.findCoach(
        user.cognitoId,
        user.organization,
      );
    }
  }

  @Get('profile/coaches')
  @ApiResponse({
    status: 200,
    description: 'Get all effective coaches assigned to the profile',
    type: PageDto<GetStudentCoachesDto>,
  })
  @ApiOperation({
    summary: 'Get all effective coaches for the user with pagination',
  })
  async findAllEffectiveCoaches(
    @User() user: UserReq,
    @Query() pageOptionsDto: FetchEffectiveCoachesDto,
  ): Promise<PageDto<GetStudentCoachesDto>> {
    if (user?.studentId) {
      return await this.userService.findCoaches(
        Number(user?.studentId),
        user.organization,
        pageOptionsDto,
        false,
      );
    } else {
      return await this.userService.findCoaches(
        user.cognitoId,
        user.organization,
        pageOptionsDto,
      );
    }
  }

  @Patch('profile')
  @ApiOperation({ summary: 'Update user profile' })
  @ApiResponse({
    status: 200,
    description: 'Update user profile',
    type: GetUserDto,
  })
  update(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<GetUserDto> {
    return this.userService.update(
      organization,
      user.accessToken,
      updateUserDto,
    );
  }

  @Patch('profile/first-login')
  @ApiOperation({ summary: 'Update user first login flag' })
  @ApiResponse({
    status: 200,
    description: 'Update user first login flag',
    type: StatusDto,
  })
  updateFirstLogin(@User() user: UserReq): Promise<StatusDto> {
    return this.userService.updateFirstLogin(user.id);
  }

  @Post('change-password')
  @ApiOperation({ summary: 'Change user password' })
  @ApiResponse({
    status: 200,
    description: 'Change user password',
    type: UserDto,
  })
  changePassword(
    @User() user: UserReq,
    @Body() changePasswordDto: ChangePasswordDto,
  ): Promise<UserDto> {
    return this.userService.changePassword(user.accessToken, changePasswordDto);
  }

  @Post('reset-password')
  @IsPublic()
  @ApiOperation({ summary: 'Reset user password' })
  @ApiResponse({
    status: 200,
    description: 'Reset user password',
    type: StatusDto,
  })
  async resetPassword(
    @Organization() organization: OrganizationDto,
    @Body() resetPasswordDto: ResetPasswordDto,
  ): Promise<StatusDto> {
    return await this.userService.resetPassword(resetPasswordDto, organization);
  }

  @Post('confirm-reset-password')
  @IsPublic()
  @ApiOperation({ summary: 'Confirm reset user password' })
  @ApiResponse({
    status: 200,
    description: 'Confirm reset user password',
    type: StatusDto,
  })
  confirmResetPassword(
    @Body() confirmResetPasswordDto: ConfirmResetPasswordDto,
  ): Promise<StatusDto> {
    return this.userService.confirmResetPassword(confirmResetPasswordDto);
  }

  @Get('profile/accept-relation/:hash')
  @ApiResponse({
    status: 200,
    description: 'Accept relation <b>(DEPRECATED)</b>',
    type: StatusDto,
  })
  @ApiParam({ name: 'hash', description: 'Hash of the user link' })
  async acceptRelation(
    @User() user: UserReq,
    @Param('hash') hash: string,
  ): Promise<StatusDto> {
    const relation = await this.userLinkService.acceptRelation(hash);
    // Confirm email
    await this.userService.confirmEmail(user.id);
    return relation;
  }

  @Get('confirm-user-relation/:hash')
  @ApiResponse({
    status: 200,
    description: 'Confirm user relation',
    type: StatusDto,
  })
  @IsPublic()
  @ApiParam({ name: 'hash', description: 'Hash of the user link' })
  async confirmUserRelation(@Param('hash') hash: string): Promise<StatusDto> {
    const relation = await this.userLinkService.acceptRelation(hash);

    // Confirm email
    await this.userService.confirmEmail(relation.details.userId);

    return { status: relation.status };
  }

  @Post('change-email')
  @ApiOperation({ summary: 'Change user email' })
  @ApiResponse({
    status: 202,
    description: 'Update user email',
    type: StatusDto,
  })
  changeEmail(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Body() changeEmailDto: ChangeEmailDto,
  ): Promise<StatusDto> {
    return this.userService.changeEmail(
      user.accessToken,
      organization.organizationShortName,
      changeEmailDto,
    );
  }

  @Post('confirm-change-email')
  @ApiOperation({ summary: 'Confirm change of user email' })
  @ApiResponse({
    status: 200,
    description: 'Confirm change of user email',
    type: StatusDto,
  })
  confirmChangeEmail(
    @User() user: UserReq,
    @Body() confirmChangeEmailDto: ConfirmChangeEmailDto,
  ): Promise<StatusDto> {
    return this.userService.confirmChangeEmail(
      user.accessToken,
      confirmChangeEmailDto,
    );
  }

  @Post('confirm-account-lost-password')
  @ApiOperation({ summary: 'Confirm account lost password' })
  @ApiResponse({
    status: 200,
    description: 'Confirm account lost password',
    type: StatusDto,
  })
  @IsPublic()
  confirmAccountLostPassword(
    @Body() confirmAccountLostPasswordDto: ConfirmAccountLostPasswordDto,
  ): Promise<StatusDto> {
    return this.userService.confirmUserEmail(
      confirmAccountLostPasswordDto.sub,
      confirmAccountLostPasswordDto.confirmationCode,
    );
  }

  @Post('change-phone')
  @ApiOperation({ summary: 'Change user phone number' })
  @ApiResponse({
    status: 200,
    description: 'Change user phone number',
    type: StatusDto,
  })
  changePhone(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Body() changePhoneDto: ChangePhoneDto,
  ): Promise<StatusDto> {
    return this.userService.changePhone(
      user.accessToken,
      organization.organizationShortName,
      changePhoneDto,
    );
  }

  @Post('confirm-change-phone')
  @ApiOperation({ summary: 'Confirm change of user phone number' })
  @ApiResponse({
    status: 200,
    description: 'Confirm change of user phone number',
    type: StatusDto,
  })
  confirmChangePhone(
    @User() user: UserReq,
    @Body() confirmChangePhoneDto: ConfirmChangePhoneDto,
  ): Promise<StatusDto> {
    return this.userService.confirmChangePhone(
      user.accessToken,
      confirmChangePhoneDto,
    );
  }

  @Post('reset-access-code')
  @ApiOperation({ summary: 'Reset user access code' })
  @ApiResponse({
    status: 202,
    description: 'Reset user access code',
    type: StatusDto,
  })
  resetAccessCode(@User() user: UserReq): Promise<StatusDto> {
    return this.userService.resetAccessCode(user.id);
  }

  @Post('resend-email-confirmation-code')
  @ApiOperation({ summary: 'Resend email confirmation code' })
  @ApiResponse({
    status: 200,
    description: 'Resend email confirmation code',
    type: StatusDto,
  })
  resendEmailConfirmationCode(@User() user: UserReq): Promise<StatusDto> {
    return this.userService.resendEmailConfirmationCode(user.accessToken);
  }

  @Post('resend-phone-confirmation-code')
  @ApiOperation({ summary: 'Resend phone confirmation code' })
  @ApiResponse({
    status: 200,
    description: 'Resend phone confirmation code',
    type: StatusDto,
  })
  resendPhoneConfirmationCode(@User() user: UserReq): Promise<StatusDto> {
    return this.userService.resendPhoneConfirmationCode(user.accessToken);
  }

  @Post('upload-avatar')
  @ApiOperation({ summary: 'Set user avatar' })
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiResponse({
    status: 200,
    description: 'Set user avatar',
    type: StatusDto,
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  async setUserAvatar(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<any> {
    return await this.userService.setAvatar(organization, file);
  }

  @Get('billing')
  @ApiOperation({ summary: 'Get user billing' })
  @ApiResponse({
    status: 200,
    description: 'Get user billing',
    type: UserPaymentDto,
  })
  async getBilling(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: GetUserCoursesDto,
  ): Promise<PageDto<UserPaymentDto>> {
    return this.userCourseService.findAll(organization, user, pageOptionsDto);
  }

  @Get('user-billing')
  @ApiOperation({ summary: 'Get user billing' })
  @ApiResponse({
    status: 200,
    description: 'Get user billing (used in the profile page)',
    type: UserBillingDto,
  })
  async getUserBilling(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: GetUserBillingDto,
  ): Promise<PageDto<UserBillingDto>> {
    return this.userCourseService.getBilling(
      organization,
      user,
      pageOptionsDto,
    );
  }

  @Get('guardian')
  @ApiOperation({ summary: 'Get user guardians' })
  @ApiResponse({
    status: 200,
    description: 'Get user guardians',
    type: [UserGuardianDto],
  })
  getUserGuardians(@User() user: UserReq): Promise<UserGuardianDto[]> {
    return this.userGuardianService.findAll(getStaticUserId(user));
  }

  @Post('guardian')
  @ApiOperation({ summary: 'Create user guardian' })
  @ApiResponse({
    status: 200,
    description: 'Create user guardian',
    type: UserGuardianDto,
  })
  async createUserGuardian(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Body() createUserGuardianDto: CreateUserGuardianDto,
  ): Promise<UserGuardianDto> {
    const created = await this.userGuardianService.create(
      organization,
      user.id,
      createUserGuardianDto,
    );

    return await this.userGuardianService.findOne(created.id, user.id);
  }

  @Patch('guardian/:id')
  @ApiOperation({ summary: 'Update user guardian' })
  @ApiResponse({
    status: 200,
    description: 'Update user guardian',
    type: UserGuardianDto,
  })
  async updateUserGuardian(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Param('id') id: number,
    @Body() updateUserGuardianDto: UpdateUserGuardianDto,
  ): Promise<UserGuardianDto> {
    const updated = await this.userGuardianService.update(
      user.id,
      id,
      updateUserGuardianDto,
    );

    return await this.userGuardianService.findOne(updated.id, user.id);
  }

  @Delete('guardian/:id')
  @ApiOperation({ summary: 'Delete user guardian' })
  @ApiResponse({
    status: 200,
    description: 'Delete user guardian',
    type: StatusDto,
  })
  async deleteUserGuardian(
    @User() user: UserReq,
    @Param('id') id: number,
  ): Promise<any> {
    const data = await this.userGuardianService.delete(user.id, id);

    return data;
  }
}
