import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { IsPublic } from '../../auth/decorators/is-public.decorator';
import { RobotsService } from '../services/robots.service';

@ApiTags('Organizations', 'RobotsTxt')
@Controller('static/robots')
@IsPublic()
export class RobotsController {
  constructor(private readonly robotsService: RobotsService) {}

  @Get()
  @ApiOperation({ summary: 'Get a robots.txt for the specific host' })
  @ApiResponse({
    status: 200,
    description: 'The found robots.txt',
    type: String,
  })
  async findOne(
    @Query('host') host: string = process.env.FRONTEND_URL,
  ): Promise<string> {
    return await this.robotsService.findOne(host);
  }
}
