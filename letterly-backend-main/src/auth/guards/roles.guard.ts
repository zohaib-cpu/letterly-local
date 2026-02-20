import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UserType } from '../decorators/user-type.decorator';
import { UserReq } from '../types/user-req.type';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredUserTypes = this.reflector.getAllAndMerge(UserType, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredUserTypes) {
      return true;
    }

    const user = this.getUserFromRequest(context);

    this.validateUserType(user, requiredUserTypes);

    return true;
  }

  private getUserFromRequest(context: ExecutionContext): UserReq {
    const request = context.switchToHttp().getRequest();
    return request.user as UserReq;
  }

  private validateUserType(user: UserReq, requiredUserTypes: number[]): void {
    // Administrator can do anything
    if (!user) {
      throw new ForbiddenException('User not found in the request scope');
    }

    if (
      user.userType === USER_TYPE.ADMINISTRATOR ||
      user.userType === USER_TYPE.SUPER_ADMINISTRATOR ||
      user.userType === USER_TYPE.LETTERLY_ADMINISTRATOR
    ) {
      return;
    }

    if (!requiredUserTypes.includes(Number(user.userType))) {
      throw new ForbiddenException(
        `Access denied. Required: ${requiredUserTypes.join(', ')}, Current: ${user.userType}`,
      );
    }
  }

  private getUserTypeName(userType: number): string {
    const types = {
      0: 'ADMINISTRATOR',
      1: 'STUDENT',
      2: 'COACH',
      3: 'MASTER_COACH',
      4: 'PARENT',
      5: 'GUARDIAN',
      6: 'TEACHER',
      7: 'LETTERLY_ADMINISTRATOR',
      8: 'SUPER_ADMINISTRATOR',
    };
    return types[userType] || 'UNKNOWN';
  }
}
