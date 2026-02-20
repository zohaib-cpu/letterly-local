import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class ReminderService {
  private readonly logger = new Logger(ReminderService.name);

  constructor(private readonly eventEmitter: EventEmitter2) {}

  // Send reminders every Sunday at 12:00 PM
  @Cron('0 0 12 * * 0')
  async processSundayReminders() {
    this.logger.log('Processing Sunday reminders');

    try {
      this.eventEmitter.emit('users.sunday-reminder');
    } catch (error) {
      this.logger.error('Failed to generate Sunday events', error.stack);
    }
  }

  // Send reminders every Wednesday at 6:00 PM
  @Cron('0 0 18 * * 3')
  async processWednesdayReminders() {
    this.logger.log('Processing Wednesday evening reminders');

    try {
      this.eventEmitter.emit('users.wednesday-reminder');
    } catch (error) {
      this.logger.error('Failed to send Wednesday reminders', error.stack);
    }
  }

  // Send reminders at end of week (Saturday at 11:59 PM)
  @Cron('59 59 23 * * 6')
  async processEndOfWeekReminders() {
    this.logger.log('Processing end of week reminders');

    try {
      this.eventEmitter.emit('users.end-of-week-reminder');
    } catch (error) {
      this.logger.error('Failed to send end of week reminders', error.stack);
    }
  }
}
