import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { AIService } from '../../ai/services/ai.service';
import { SubmissionAIService } from '../../assignments/services/submission/submission-ai.service';
import { KnowledgePointService } from '../../assignments/services/knowledge-point/knowledge-point.service';

@Injectable()
export class SubmissionFeedbackService {
  private readonly logger = new Logger(SubmissionFeedbackService.name);

  constructor(
    private readonly aiService: AIService,
    private readonly submissionAIService: SubmissionAIService,
    private readonly knowledgePointService: KnowledgePointService,
  ) {}

  @Cron('*/5 * * * * *')
  async handleCron() {
    try {
      const submissions =
        await this.submissionAIService.findAllForAIFeedback(5);

      if (submissions.length !== 0) {
        this.logger.debug(
          `Found ${submissions.length} submissions for AI feedback`,
        );
      }

      for await (const submission of submissions) {
        try {
          this.logger.debug(`Processing submission ${submission.id}`);

          const knowledgePoints =
            await this.knowledgePointService.getKnowledgePoints(
              submission.assignment.id,
              submission.assignment?.classTopic?.id,
              submission.assignment?.classTopic?.class?.id,
              submission.organization.id,
            );

          if (knowledgePoints.length === 0) {
            this.logger.debug(
              `No knowledge points found for submission ${submission.id}`,
            );
            continue;
          }

          this.logger.debug(
            `Knowledge points found for submission ${submission.id}: ${knowledgePoints.length}`,
          );

          const KPS =
            await this.knowledgePointService.prepareKnowledgePointsForAI(
              knowledgePoints,
            );

          this.logger.debug(
            `Knowledge points prepared for submission ${submission.id}: ${knowledgePoints.length}`,
          );

          await this.submissionAIService.processSubmission(
            submission,
            KPS,
            knowledgePoints,
          );

          this.logger.debug(`Submission ${submission.id} processed`);

          await new Promise((resolve) => {
            setTimeout(() => {
              this.logger.debug(
                'Resolver triggered for submission:',
                submission?.id || 'unknown',
              );
              resolve(null);
            }, 1000);
          });
        } catch (error) {
          this.logger.error(
            `Error processing submission ${submission.id}:`,
            error.stack,
          );
          continue;
        }
      }
    } catch (error) {
      this.logger.error('Failed to process submissions:', error.stack);
    }
  }
}
