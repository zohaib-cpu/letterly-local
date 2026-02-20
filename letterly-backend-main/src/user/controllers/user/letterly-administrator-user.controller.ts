// NestJS Framework Imports
import {
  Body,
  Controller,
  Get,
  Param,
  ParseBoolPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

// Authentication & Authorization
import { UserType } from '../../../auth/decorators/user-type.decorator';
import { JwtGuard } from '../../../auth/guards/jwt.guard';
import { RolesGuard } from '../../../auth/guards/roles.guard';
import { UserReq } from '../../../auth/types/user-req.type';

// Common/Shared Imports
import { ApiPaginatedResponse } from '../../../common/decorators/api-paginated-response.decorator';
import { PageDto } from '../../../common/dto/page.dto';
import { StatusDto } from '../../../common/dto/status.dto';

// User Module Imports
import { USER_TYPE } from '../../constants/user-type.constant';
import { User, UseUser } from '../../decorators/user.decorator';

// DTOs
import { AdminAccessCodeDto } from '../../dto/admin-access-code.dto';
import { AdminCreateUserRelationshipDto } from '../../dto/admin-create-user-relationship.dto';
import { AdminCreateUserDto } from '../../dto/admin-create-user.dto';
import { AdminFetchUserDto } from '../../dto/admin-fetch-user.dto';
import { AdminPasswordDto } from '../../dto/admin-password.dto';
import { AdminUpdateUserDto } from '../../dto/admin-update-user.dto';
import { AdminUserDto } from '../../dto/admin-user.dto';
import { AdminVerifyAttributeDto } from '../../dto/admin-verify-attribute.dto';
import { CreateUserGuardianDto } from '../../dto/create-user-guardian.dto';
import { UserGuardianDto } from '../../dto/guardian.dto';
import { UpdateUserGuardianDto } from '../../dto/update-user-guardian.dto';

// Services
import { AdminUserService } from '../../services/user/admin-user.service';
import { UserGuardianService } from '../../services/user/user-guardian.service';

@ApiTags('Admin users')
@Controller('letterly-administrator/users')
@UseGuards(RolesGuard)
@UserType([USER_TYPE.LETTERLY_ADMINISTRATOR])
@UseUser()
@UseGuards(JwtGuard)
@ApiBearerAuth()
export class LetterlyAdministratorUserController {
  constructor(
    private readonly adminUserService: AdminUserService,
    private readonly userGuardianService: UserGuardianService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get global list of users from all organizations' })
  @ApiPaginatedResponse(AdminUserDto)
  async findUsers(
    @User() user: UserReq,
    @Query() pageOptionsDto: AdminFetchUserDto,
    @Query('active', new ParseBoolPipe({ optional: true })) active?: boolean,
  ): Promise<PageDto<AdminUserDto>> {
    if (active !== undefined) {
      pageOptionsDto.active = active;
    }
    const data = this.adminUserService.findAll(pageOptionsDto);

    return data;
  }

  @Post()
  @ApiOperation({ summary: 'Create user' })
  @ApiResponse({
    status: 201,
    description: 'User created',
    type: AdminUserDto,
  })
  async create(
    @Body() createUserDto: AdminCreateUserDto,
  ): Promise<AdminUserDto> {
    return await this.adminUserService.create(createUserDto);
  }

  @Post(':userId/relationship')
  @ApiOperation({ summary: 'Create user relationship' })
  @ApiResponse({
    status: 201,
    description: 'User relationship created',
    type: StatusDto,
  })
  @ApiParam({ name: 'userId', type: Number })
  async createRelationship(
    @User() user: UserReq,
    @Body() createUserRelationshipDto: AdminCreateUserRelationshipDto,
  ): Promise<StatusDto> {
    return await this.adminUserService.createRelationship(
      createUserRelationshipDto,
    );
  }

  @Get(':userId')
  @ApiOperation({ summary: 'Get user details' })
  @ApiResponse({
    status: 200,
    description: 'User details',
    type: AdminUserDto,
  })
  async findOne(
    @User() user: UserReq,
    @Param('userId') userId: number,
  ): Promise<AdminUserDto> {
    return this.adminUserService.findOne(userId);
  }

  @Patch(':userId')
  @ApiOperation({ summary: 'Update user details' })
  @ApiResponse({
    status: 200,
    description: 'User details updated',
    type: AdminUserDto,
  })
  @ApiParam({ name: 'userId', type: Number })
  async update(
    @Param('userId') userId: number,
    @Body() updateUserDto: AdminUpdateUserDto,
  ) {
    return await this.adminUserService.update(userId, updateUserDto);
  }

  @Post('set-enabled/:userId')
  @ApiOperation({ summary: 'Set user enabled or disabled' })
  @ApiResponse({
    status: 200,
    description: 'User enabled',
    type: StatusDto,
  })
  @ApiParam({ name: 'userId', type: Number })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        enabled: {
          type: 'boolean',
          description: 'Whether to enable or disable the user',
        },
      },
    },
  })
  async setEnabled(
    @Param('userId') userId: number,
    @Body() body: { enabled: boolean },
  ): Promise<StatusDto> {
    return await this.adminUserService.setUserEnabled(userId, body.enabled);
  }

  @Post('reset-password/:userId')
  @ApiOperation({ summary: 'Reset user password' })
  @ApiResponse({
    status: 200,
    description: 'User password reset',
    type: StatusDto,
  })
  @ApiParam({ name: 'userId', type: Number })
  async resetPassword(@Param('userId') userId: number): Promise<StatusDto> {
    return await this.adminUserService.resetPassword(userId);
  }

  @Post('expire-password/:userId')
  @ApiOperation({ summary: 'Set user password expired' })
  @ApiResponse({
    status: 200,
    description: 'User password expired set',
    type: StatusDto,
  })
  @ApiParam({ name: 'userId', type: Number })
  async setPasswordExpired(
    @Param('userId') userId: number,
  ): Promise<StatusDto> {
    return await this.adminUserService.setPasswordExpired(userId);
  }

  @Post('set-password/:userId')
  @ApiOperation({ summary: 'Set user password' })
  @ApiResponse({
    status: 200,
    description: 'User password set',
    type: StatusDto,
  })
  @ApiParam({ name: 'userId', type: Number })
  async setPassword(
    @Param('userId') userId: number,
    @Body() body: AdminPasswordDto,
  ): Promise<StatusDto> {
    return await this.adminUserService.setPassword(userId, body.password);
  }

  @Post('force-logout/:userId')
  @ApiOperation({ summary: 'Force logout user' })
  @ApiResponse({
    status: 200,
    description: 'User forced to logout',
    type: StatusDto,
  })
  @ApiParam({ name: 'userId', type: Number })
  async forceLogout(@Param('userId') userId: number): Promise<StatusDto> {
    return await this.adminUserService.forceLogout(userId);
  }

  @Post('reset-access-code/:userId')
  @ApiOperation({ summary: 'Reset user access code' })
  @ApiResponse({
    status: 202,
    description:
      'Reset user access code (in the details it will return the new token)',
    type: StatusDto,
  })
  @ApiParam({ name: 'userId', type: Number, description: 'User ID' })
  async resetAccessCode(
    @User() user: UserReq,
    @Param('userId') userId: number,
    @Body() body: AdminAccessCodeDto,
  ): Promise<StatusDto> {
    const status = await this.adminUserService.resetAccessCode(
      userId,
      body?.accessCode,
    );

    return status;
  }

  @Post('remove-access-code/:userId')
  @ApiOperation({ summary: 'Remove user access code' })
  @ApiResponse({
    status: 202,
    description: 'Remove user access code',
    type: StatusDto,
  })
  @ApiParam({ name: 'userId', type: Number, description: 'User ID' })
  async removeAccessCode(
    @User() user: UserReq,
    @Param('userId') userId: number,
  ): Promise<StatusDto> {
    const status = await this.adminUserService.removeAccessCode(userId);

    return status;
  }

  @Post(':userId/guardian')
  @ApiOperation({ summary: 'Create user guardian as administrator' })
  @ApiResponse({
    status: 201,
    description: 'Guardian created',
    type: UserGuardianDto,
  })
  @ApiParam({ name: 'userId', type: Number })
  async createUserGuardian(
    @Param('userId') userId: number,
    @Body() createUserGuardianDto: CreateUserGuardianDto,
  ): Promise<UserGuardianDto> {
    const created = await this.userGuardianService.create(
      null,
      userId,
      createUserGuardianDto,
    );

    return await this.userGuardianService.findOne(created.id, userId);
  }

  @Patch(':userId/guardian/:guardianId')
  @ApiOperation({ summary: 'Update user guardian as administrator' })
  @ApiResponse({
    status: 200,
    description: 'Guardian updated',
    type: UserGuardianDto,
  })
  @ApiParam({ name: 'userId', type: Number })
  @ApiParam({ name: 'guardianId', type: Number })
  async updateUserGuardian(
    @Param('userId') userId: number,
    @Param('guardianId') guardianId: number,
    @Body() updateUserGuardianDto: UpdateUserGuardianDto,
  ): Promise<UserGuardianDto> {
    const updated = await this.userGuardianService.update(
      userId,
      guardianId,
      updateUserGuardianDto,
    );

    return await this.userGuardianService.findOne(updated.id, userId);
  }

  @Post(':userId/grant-letterly-admin')
  @ApiOperation({ summary: 'Grant Letterly administrator privileges' })
  @ApiResponse({
    status: 200,
    description: 'Letterly administrator privileges granted',
    type: StatusDto,
  })
  @ApiParam({ name: 'userId', type: Number })
  @UserType([USER_TYPE.LETTERLY_ADMINISTRATOR])
  async grantLetterlyAdmin(
    @User() user: UserReq,
    @Param('userId') userId: number,
  ): Promise<StatusDto> {
    return await this.adminUserService.grantLetterlyAdmin(userId);
  }

  @Post(':userId/grant-local-super-admin')
  @ApiOperation({ summary: 'Grant Local Super Administrator privileges' })
  @ApiResponse({
    status: 200,
    description: 'Local Super Administrator privileges granted',
    type: StatusDto,
  })
  @ApiParam({ name: 'userId', type: Number })
  @UserType([USER_TYPE.LETTERLY_ADMINISTRATOR])
  async grantLocalSuperAdmin(
    @User() user: UserReq,
    @Param('userId') userId: number,
  ): Promise<StatusDto> {
    return await this.adminUserService.grantLocalSuperAdmin(userId);
  }

  @Post(':userId/grant-local-admin')
  @ApiOperation({ summary: 'Grant Local Administrator privileges' })
  @ApiResponse({
    status: 200,
    description: 'Local Administrator privileges granted',
    type: StatusDto,
  })
  @ApiParam({ name: 'userId', type: Number })
  @UserType([USER_TYPE.LETTERLY_ADMINISTRATOR])
  async grantLocalAdmin(
    @User() user: UserReq,
    @Param('userId') userId: number,
  ): Promise<StatusDto> {
    return await this.adminUserService.grantLocalAdmin(userId);
  }

  @Post(':userId/force-set-verified-attributes')
  @ApiOperation({ summary: 'Force set verified attributes' })
  @ApiResponse({
    status: 200,
    description: 'Verified attributes set',
    type: StatusDto,
  })
  @ApiParam({ name: 'userId', type: Number })
  async forceSetVerifiedAttributes(
    @Param('userId') userId: number,
    @Body() body: AdminVerifyAttributeDto,
  ): Promise<StatusDto> {
    return await this.adminUserService.forceSetVerifiedAttributes(
      userId,
      body.attributes,
    );
  }
}
