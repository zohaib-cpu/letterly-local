import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { SocialLoginService } from './social-login.service';
import { CreateSocialLoginDto } from './dto/create-social-login.dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SocialLoginDto } from './dto/social-login.dto';
import { ApiResponse } from '@nestjs/swagger';
import { IsPublic } from '../auth/decorators/is-public.decorator';
import { UpdateSocialLoginDto } from './dto/update-social-login.dto';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { User } from '../user/decorators/user.decorator';
import { UserReq } from '../auth/types/user-req.type';

@Controller('static/social-login')
@ApiTags('Social Login (For Cognito)')
export class SocialLoginController {
  constructor(private readonly socialLoginService: SocialLoginService) {}

  @IsPublic()
  @Get(':hash')
  @ApiOperation({ summary: 'Get a social login by hash' })
  @ApiResponse({
    status: 200,
    description: 'The social login has been successfully retrieved.',
    type: SocialLoginDto,
  })
  async getSocialLogin(@Param('hash') hash: string) {
    return await this.socialLoginService.getSocialLogin(hash);
  }

  @IsPublic()
  @Post()
  @ApiOperation({ summary: 'Create a new social login' })
  @ApiResponse({
    status: 201,
    description: 'The social login has been successfully created.',
    type: SocialLoginDto,
  })
  async createSocialLogin(@Body() socialLogin: CreateSocialLoginDto) {
    return await this.socialLoginService.createSocialLogin(socialLogin);
  }

  @Patch('confirm')
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a social login' })
  @ApiResponse({
    status: 200,
    description: 'The social login has been successfully updated.',
    type: SocialLoginDto,
  })
  async updateSocialLogin(
    @User() user: UserReq,
    @Body() body: UpdateSocialLoginDto,
  ) {
    return await this.socialLoginService.updateSocialLogin(
      body.hash,
      user.cognitoId,
    );
  }
}
