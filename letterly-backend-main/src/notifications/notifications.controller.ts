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

import {
  Organization,
  UseOrganization,
} from '../organizations/decorators/organization.decorator';
import { OrganizationDto } from '../organizations/dto/organization/organization.dto';
import { NotificationFilterDto } from './dto/notification-filter.dto';
import { PageDto } from '../common/dto/page.dto';

@ApiTags('Notifications')
@Controller('notifications')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get()
  @ApiOperation({ summary: 'Get notifications for the current user' })
  @ApiPaginatedResponse(NotificationEmailDto)
  async findAll(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: NotificationFilterDto,
  ): Promise<PageDto<NotificationEmailDto>> {
    return this.notificationsService.findUserNotifications(
      user.id,
      pageOptionsDto,
      organization,
    );
  }

  @Get('emails')
  @ApiOperation({ summary: 'Get all email notifications for the current user' })
  @ApiPaginatedResponse(NotificationEmailFullDto)
  async findAllEmails(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: NotificationFilterDto,
  ): Promise<PageDto<NotificationEmailFullDto>> {
    return this.notificationsService.findUserEmails(
      user.id,
      pageOptionsDto,
      organization,
    );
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
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
  ): Promise<boolean> {
    return this.notificationsService.markAsAcknowledged(id, user);
  }
}
