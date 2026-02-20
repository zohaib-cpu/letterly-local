import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Query,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { EventsService } from './services/events.service';
import { EventProcessingService } from './services/event-processing.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { EventDto } from './dto/event.dto';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { PageDto } from '../common/dto/page.dto';
import { PageOptionsDto } from '../common/dto/page-options.dto';
import { ApiPaginatedResponse } from '../common/decorators/api-paginated-response.decorator';
import {
  UseOrganization,
  Organization,
} from '../organizations/decorators/organization.decorator';
import { OrganizationDto } from '../organizations/dto/organization/organization.dto';

@ApiTags('Events')
@Controller('events')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
export class EventsController {
  constructor(
    private readonly eventsService: EventsService,
    private readonly eventProcessingService: EventProcessingService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new event' })
  @ApiResponse({
    status: 201,
    description: 'The event has been successfully created.',
    type: EventDto,
  })
  create(
    @Organization() organization: OrganizationDto,
    @Body() createEventDto: CreateEventDto,
  ): Promise<EventDto> {
    return this.eventsService.create(organization, createEventDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all events' })
  @ApiPaginatedResponse(EventDto)
  async findAll(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<EventDto>> {
    return this.eventsService.findAll(organization, pageOptionsDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an event' })
  @ApiResponse({
    status: 200,
    description: 'The event has been successfully updated.',
    type: EventDto,
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateEventDto: UpdateEventDto,
  ): Promise<EventDto> {
    return this.eventsService.update(+id, updateEventDto);
  }
}
