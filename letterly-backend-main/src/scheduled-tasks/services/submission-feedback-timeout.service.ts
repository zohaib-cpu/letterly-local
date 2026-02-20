import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { SubmissionAIService } from '../../assignments/services/submission/submission-ai.service';

@Injectable()
export class SubmissionFeedbackTimeoutService {
  private readonly logger = new Logger(SubmissionFeedbackTimeoutService.name);

  constructor(private readonly submissionAIService: SubmissionAIService) {}

  @Cron('*/30 * * * * *')
  async handleCron() {
    try {
      await this.submissionAIService.cleanupSubmissions();
    } catch (error) {
      this.logger.error('Failed to process submissions:', error.stack);
    }
  }
}
