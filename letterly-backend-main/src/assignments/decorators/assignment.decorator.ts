import {
  applyDecorators,
  UseInterceptors,
  createParamDecorator,
  ExecutionContext,
} from '@nestjs/common';
import { ApiParam, ApiQuery } from '@nestjs/swagger';
import { AssignmentInterceptor } from '../interceptors/assignment.interceptor';
import { AssignmentDto } from '../dto/assignment/assignment.dto';

export function UseAssignment() {
  return applyDecorators(
    UseInterceptors(AssignmentInterceptor),
    ApiParam({
      name: 'assignmentId',
      type: 'number',
      description: 'Assignment ID',
      example: 1,
    }),
    ApiQuery({
      name: 'studentId',
      type: 'number',
      description: 'Student ID',
      example: 1,
      required: false,
    }),
  );
}

export const Assignment = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.assignment as AssignmentDto;
  },
);
