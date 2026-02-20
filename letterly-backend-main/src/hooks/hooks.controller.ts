import { Body, Controller, Param, Post, UseGuards } from '@nestjs/common';
import { HooksService } from './hooks.service';
import { StatusDto } from '../common/dto/status.dto';
import {
  ApiBody,
  ApiHeader,
  ApiOperation,
  ApiParam,
  ApiResponse,
} from '@nestjs/swagger';
import { LinkDto } from './dto/link.dto';
import { LambdaGuard } from '../auth/guards/lambda.guard';

@Controller('static/hooks')
export class HooksController {
  constructor(private readonly hooksService: HooksService) {}

  @Post('link/:provider')
  @ApiOperation({ summary: 'Link a provider (SSO account) to a user' })
  @ApiResponse({
    status: 200,
    description: 'Link a provider (SSO account) to a user',
    type: StatusDto,
  })
  @ApiParam({
    name: 'provider',
    type: String,
    description: 'The provider',
    example: 'google',
  })
  @ApiBody({ type: LinkDto, description: 'The link data' })
  @UseGuards(LambdaGuard)
  @ApiHeader({
    name: 'x-lambda-token',
    description: 'The Lambda token',
    required: true,
    schema: {
      example: process.env.LAMBDA_API_KEY || 'iGASFJihSGihadsgfiASFUgiadshg',
    },
  })
  async providerLink(
    @Param('provider') provider: string = 'google',
    @Body() linkDto: LinkDto,
  ) {
    return await this.hooksService.providerLink(
      provider,
      linkDto.cognitoId,
      linkDto.providerUserId,
    );
  }
}
