import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserReq } from '../auth/types/user-req.type';
import { USER_TYPE } from '../user/constants/user-type.constant';

@Injectable()
export class SqlGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user as UserReq;

    if (!user) {
      throw new ForbiddenException('User not found in the request scope');
    }

    // Only allow administrators and super administrators to access SQL interface
    const allowedUserTypes = [
      USER_TYPE.ADMINISTRATOR,
      USER_TYPE.SUPER_ADMINISTRATOR,
      USER_TYPE.LETTERLY_ADMINISTRATOR,
    ];

    if (!allowedUserTypes.includes(Number(user.userType))) {
      throw new ForbiddenException(
        'Access denied. SQL interface is only available to administrators.',
      );
    }

    return true;
  }
}
