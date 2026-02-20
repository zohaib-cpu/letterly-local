import { applyDecorators, UseInterceptors } from '@nestjs/common';
import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { UserInterceptor } from '../interceptors/user.interceptor';
import { UserReq } from '../../auth/types/user-req.type';
import { ParentInterceptor } from '../interceptors/parent.interceptor';

export function UseUser() {
  return applyDecorators(UseInterceptors(UserInterceptor, ParentInterceptor));
}

export const User = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): UserReq => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
