import {
  applyDecorators,
  UseInterceptors,
  createParamDecorator,
  ExecutionContext,
} from '@nestjs/common';
import { ApiParam } from '@nestjs/swagger';
import { ClassInterceptor } from '../interceptors/classes.interceptor';
import { ClassDto } from '../dto/class/classes.dto';

export function UseClass() {
  return applyDecorators(
    UseInterceptors(ClassInterceptor),
    ApiParam({
      name: 'classId',
      type: 'number',
      description: 'Class ID',
      example: 1,
    }),
  );
}

export const Classes = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.class as ClassDto;
  },
);
