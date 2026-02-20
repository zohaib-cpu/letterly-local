import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { AuthEventsService } from './auth-events.service';
import { AuthEventsQueryDto } from './dto/auth-events-query.dto';
import { IsPublic } from '../auth/decorators/is-public.decorator';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthEvent } from './entities/auth-event.entity';
import { CreateAuthEventDto } from './dto/create-auth-event.dto';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { UseUser } from '../user/decorators/user.decorator';

@UseGuards(JwtGuard)
@ApiBearerAuth()
@UseUser()
@ApiTags('AuthEvents (debug)')
@Controller('static/auth-events')
export class AuthEventsController {
  constructor(private readonly authEventsService: AuthEventsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all auth events' })
  @ApiResponse({
    status: 200,
    description: 'The list of auth events',
    type: AuthEvent,
    isArray: true,
  })
  async findAll(@Query() query: AuthEventsQueryDto) {
    return await this.authEventsService.findAll(
      query.organization,
      query.user,
      query.event,
      query.data,
      query.dateFrom,
      query.dateTo,
    );
  }

  @Post()
  @IsPublic()
  @ApiOperation({ summary: 'Create an auth event' })
  @ApiResponse({
    status: 201,
    description: 'The created auth event',
    type: AuthEvent,
  })
  async create(@Body() body: CreateAuthEventDto) {
    return this.authEventsService.create(body);
  }
}
