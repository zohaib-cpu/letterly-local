import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Patch,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtGuard } from '../../../auth/guards/jwt.guard';
import { UserReq } from '../../../auth/types/user-req.type';
import { User, UseUser } from '../../decorators/user.decorator';
import { GetUserDto } from '../../dto/get-user.dto';
import { UserService } from '../../services/user/user.service';
import { UpdateUserDto } from '../../dto/update-user.dto';
import { StatusDto } from '../../../common/dto/status.dto';
import { UserDto } from '../../dto/user.dto';
import { BasicUserDto } from '../../dto/user-basic.dto';
import { ChangeEmailDto } from '../../dto/change-email.dto';
import { ChangePasswordDto } from '../../dto/change-password.dto';
import { ChangePhoneDto } from '../../dto/change-phone.dto';
import { ConfirmChangeEmailDto } from 'src/user/dto/confirm-change-email.dto';
import { ConfirmChangePhoneDto } from 'src/user/dto/confirm-change-phone.dto';
import { ConfirmAccountLostPasswordDto } from '../../dto/confirm-account-lost-password.dto';
import { IsPublic } from '../../../auth/decorators/is-public.decorator';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Users Global')
@Controller('users/global')
@UseGuards(JwtGuard)
@ApiBearerAuth()
@UseUser()
export class UserGlobalController {
  constructor(private readonly userService: UserService) {}

  @Get('profile')
  @ApiOperation({ summary: 'Get user profile' })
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

  @Get('profile/basic')
  @ApiOperation({ summary: 'Get user profile basic info' })
  @ApiResponse({
    status: 200,
    description: 'Get user profile basic info',
    type: BasicUserDto,
  })
  async findBasicInfo(@User() user: UserReq): Promise<BasicUserDto> {
    if (user?.studentId) {
      return await this.userService.findBasicInfo(
        Number(user?.studentId),
        user.organization,
        false,
      );
    } else {
      return await this.userService.findBasicInfo(
        user.cognitoId,
        user.organization,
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
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<GetUserDto> {
    return this.userService.update(null, user.accessToken, updateUserDto);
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

  @Post('change-email')
  @ApiOperation({ summary: 'Change user email' })
  @ApiResponse({
    status: 202,
    description: 'Update user email',
    type: StatusDto,
  })
  changeEmail(
    @User() user: UserReq,
    @Body() changeEmailDto: ChangeEmailDto,
  ): Promise<StatusDto> {
    return this.userService.changeEmail(user.accessToken, null, changeEmailDto);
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

  @Post('change-phone')
  @ApiOperation({ summary: 'Change user phone number' })
  @ApiResponse({
    status: 200,
    description: 'Change user phone number',
    type: StatusDto,
  })
  changePhone(
    @User() user: UserReq,
    @Body() changePhoneDto: ChangePhoneDto,
  ): Promise<StatusDto> {
    return this.userService.changePhone(user.accessToken, null, changePhoneDto);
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
}
