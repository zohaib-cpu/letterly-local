import {
  BadGatewayException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class SentryService {
  ok() {
    return {
      status: 'ok',
      uptime: process.uptime(),
    };
  }

  getBadRequest() {
    throw new BadGatewayException('[debug] Sentry bad request');
  }

  getBadGateway() {
    throw new BadGatewayException('[debug] Sentry bad gateway');
  }

  getInternalServerError() {
    throw new InternalServerErrorException(
      '[debug] Sentry internal server error',
    );
  }

  getNotFound() {
    throw new NotFoundException('[debug] Sentry not found');
  }

  getUnauthorized() {
    throw new UnauthorizedException('[debug] Sentry unauthorized');
  }

  getForbidden() {
    throw new ForbiddenException('[debug] Sentry forbidden');
  }
}
