import {
  applyDecorators,
  UseInterceptors,
  createParamDecorator,
  ExecutionContext,
} from '@nestjs/common';
import { ApiParam } from '@nestjs/swagger';
import { ClassTopicInterceptor } from '../interceptors/class-topic.interceptor';
import { ClassTopicDto } from '../dto/class-topic/class-topic.dto';

export function UseClassTopic() {
  return applyDecorators(
    UseInterceptors(ClassTopicInterceptor),
    ApiParam({
      name: 'classTopicId',
      type: 'number',
      description: 'Class Topic ID',
      example: 1,
    }),
  );
}

export const ClassTopic = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.classTopic as ClassTopicDto;
  },
);
