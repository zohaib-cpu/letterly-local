import { Injectable, NestMiddleware, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class HoneypotMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HoneypotMiddleware');
  private readonly trapRoutes: string[];

  constructor(private readonly configService: ConfigService) {
    this.trapRoutes = this.configService.get<string[]>('honeypot.trapRoutes');
  }

  use(req: Request, res: Response, next: NextFunction) {
    const path = req.originalUrl;

    if (this.trapRoutes.some((trap) => path.includes(trap.toLowerCase()))) {
      this.logger.warn(
        `[BOT] detected accessing honeypot route: [${req.method}:${req.originalUrl}] from IP: ${req.ip} and agent: ${req.headers['user-agent']}`,
      );

      return res.redirect(
        `https://google.pl/search?q=Please%20leave%20this%20website%20alone: ${path.toLowerCase()}`,
      );
    }

    next();

    return false;
  }
}
