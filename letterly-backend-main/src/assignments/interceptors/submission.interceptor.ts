import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  BadRequestException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { OrganizationContext } from '../../organizations/services/organization-context.service';
import { SubmissionContext } from '../services/submission/submission-context.service';
import { SubmissionService } from '../services/submission/submission.service';

@Injectable()
export class SubmissionInterceptor implements NestInterceptor {
  constructor(
    private submissionContext: SubmissionContext,
    private submissionService: SubmissionService,
    private organizationContext: OrganizationContext,
  ) {}

  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();
    const submission = this.submissionContext.getSubmission();
    const organization = this.organizationContext.getOrganization();

    if (submission) {
      request['submission'] = submission;

      return next.handle().pipe();
    }

    if ('submissionId' in request.params && submission === undefined) {
      const rawSubmission = request.params.submissionId;

      if (
        !rawSubmission ||
        rawSubmission === '{submission}' ||
        rawSubmission === 'submissions'
      ) {
        throw new BadRequestException('Submission parameter is required');
      }

      if (isNaN(rawSubmission)) {
        throw new BadRequestException('Submission must be a valid number');
      }

      const submission = await this.submissionService.findOne(
        organization,
        +rawSubmission,
      );

      if (!submission) {
        throw new BadRequestException('Submission must exists in the database');
      }

      request['submission'] = submission;

      this.submissionContext.setSubmission(submission);

      request['submission'] = submission;
    }

    return next.handle().pipe();
  }
}
