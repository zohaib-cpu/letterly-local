import { Controller, Get } from '@nestjs/common';
import { SentryService } from './sentry.service';
import { ApiTags } from '@nestjs/swagger';
@Controller('static/sentry')
@ApiTags('Sentry')
export class SentryController {
  constructor(private readonly sentryService: SentryService) {}

  @Get()
  getSentry() {
    return this.sentryService.ok();
  }

  @Get('bad-request')
  getBadRequest() {
    return this.sentryService.getBadRequest();
  }

  @Get('bad-gateway')
  getBadGateway() {
    return this.sentryService.getBadGateway();
  }

  @Get('internal-server-error')
  getInternalServerError() {
    return this.sentryService.getInternalServerError();
  }

  @Get('not-found')
  getNotFound() {
    return this.sentryService.getNotFound();
  }

  @Get('unauthorized')
  getUnauthorized() {
    return this.sentryService.getUnauthorized();
  }

  @Get('forbidden')
  getForbidden() {
    return this.sentryService.getForbidden();
  }
}
