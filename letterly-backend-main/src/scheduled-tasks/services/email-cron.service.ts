import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class EmailCronService {
  private readonly logger = new Logger(EmailCronService.name);

  constructor(private readonly eventEmitter: EventEmitter2) {}

  // Send emails every 5 minutes
  @Cron('*/5 * * * *')
  async processEmailGeneration() {
    this.logger.log('Processing Email Generation');
    this.eventEmitter.emit('emails.cron');
  }
}
