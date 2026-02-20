import {
  applyDecorators,
  UseInterceptors,
  createParamDecorator,
  ExecutionContext,
} from '@nestjs/common';
import { ApiParam } from '@nestjs/swagger';
import { SubmissionInterceptor } from '../interceptors/submission.interceptor';
import { SubmissionDto } from '../dto/submission/submission.dto';

export function UseSubmission() {
  return applyDecorators(
    UseInterceptors(SubmissionInterceptor),
    ApiParam({
      name: 'submissionId',
      type: 'number',
      description: 'Submission ID',
      example: 1,
    }),
  );
}

export const Submission = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.submission as SubmissionDto;
  },
);
