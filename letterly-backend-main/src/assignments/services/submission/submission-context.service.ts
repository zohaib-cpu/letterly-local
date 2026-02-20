import { Injectable, Scope } from '@nestjs/common';
import { SubmissionDto } from '../../dto/submission/submission.dto';

@Injectable({ scope: Scope.REQUEST })
export class SubmissionContext {
  private submission: SubmissionDto;

  async setSubmission(submission: SubmissionDto) {
    this.submission = submission;

    return this.getSubmission();
  }

  getSubmission(): SubmissionDto {
    return this.submission;
  }

  getID(): SubmissionDto['id'] {
    return this.submission.id;
  }
}
