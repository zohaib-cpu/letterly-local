import { Body, Controller, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { OrganizationContext } from '../organizations/services/organization-context.service';
import { UseOrganization } from '../organizations/decorators/organization.decorator';
import { GlobalTokenLoginDto } from './dto/global-access-code-login.dto';
import { UsernamePasswordLoginDto } from './dto/username-password-login.dto';
import { CognitoCustomAuth } from './dto/cognito-custom-auth.dto';
import { Throttle } from '@nestjs/throttler';

@Controller('auth')
@ApiTags('Authorization')
export class AuthController {
  constructor(
    private authService: AuthService,
    private organizationContext: OrganizationContext,
  ) {}

  @Post('login/username-password')
  @Throttle({
    default: {
      ttl: 15000,
      limit: 10,
      getTracker: (req: Record<string, any>) => {
        const clientIp =
          (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.ip;
        const browserId =
          req.headers['x-browser-id'] ||
          req.headers['X-Browser-ID'] ||
          req.headers['X-Browser-Id'] ||
          'unknown';

        return `${clientIp}-${browserId}`;
      },
    },
  })
  @UseOrganization()
  @ApiResponse({
    status: HttpStatus.OK,
    type: CognitoCustomAuth,
  })
  async loginUsernamePassword(@Body() loginDto: UsernamePasswordLoginDto) {
    const data = await this.authService.loginUsernamePassword(
      loginDto.username,
      loginDto.password,
      this.organizationContext.getOrganization(),
    );

    return data;
  }

  @Post('login/code')
  @Throttle({
    default: {
      ttl: 15000,
      limit: 10,
      getTracker: (req: Record<string, any>) => {
        const clientIp =
          (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.ip;
        const browserId =
          req.headers['x-browser-id'] ||
          req.headers['X-Browser-ID'] ||
          req.headers['X-Browser-Id'] ||
          'unknown';

        // console.log(req.headers);
        console.log(`${clientIp}-${browserId}`);
        return `${clientIp}-${browserId}`;
      },
    },
  })
  @UseOrganization()
  @ApiResponse({
    status: HttpStatus.OK,
    type: CognitoCustomAuth,
  })
  async loginCode(@Body() globalTokenLoginDto: GlobalTokenLoginDto) {
    const data = await this.authService.loginGlobalToken(
      globalTokenLoginDto.code,
      this.organizationContext.getOrganization(),
    );

    return data;
  }
}
