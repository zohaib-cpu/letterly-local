import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { NotificationsService } from './notifications.service';
import { UserDto } from '../user/dto/user.dto';
import { User, UseUser } from '../user/decorators/user.decorator';
import { ApiPaginatedResponse } from 'src/common/decorators/api-paginated-response.decorator';
import { NotificationEmailDto } from './dto/notification-email.dto';
import { NotificationEmailFullDto } from './dto/notification-email-full.dto';

import { NotificationFilterDto } from './dto/notification-filter.dto';
import { PageDto } from '../common/dto/page.dto';

@ApiTags('Notifications')
@Controller('notifications/global')
@UseGuards(JwtGuard)
@ApiBearerAuth()
@UseUser()
export class NotificationsGlobalController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all global notifications' })
  @ApiPaginatedResponse(NotificationEmailDto)
  async findAllGlobalNotifications(
    @User() user: UserDto,
    @Query() pageOptionsDto: NotificationFilterDto,
  ): Promise<PageDto<NotificationEmailDto>> {
    return this.notificationsService.findUserNotifications(
      user.id,
      pageOptionsDto,
    );
  }

  @Get('emails')
  @ApiOperation({
    summary: 'Get all global email notifications for the current user',
  })
  @ApiPaginatedResponse(NotificationEmailFullDto)
  async findAllEmails(
    @User() user: UserDto,
    @Query() pageOptionsDto: NotificationFilterDto,
  ): Promise<PageDto<NotificationEmailFullDto>> {
    return this.notificationsService.findUserEmails(user.id, pageOptionsDto);
  }

  @Patch('dismiss/:id')
  @ApiOperation({ summary: 'Acknowledge a notification' })
  @ApiResponse({
    status: 200,
    description: 'The notification has been successfully acknowledged.',
    type: Boolean,
  })
  async dismissNotification(
    @Param('id', ParseIntPipe) id: number,
    @User() user: UserDto,
  ): Promise<boolean> {
    return this.notificationsService.markAsAcknowledged(id, user);
  }
}
