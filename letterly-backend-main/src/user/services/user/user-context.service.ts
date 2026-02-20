import { Injectable, Scope, UnauthorizedException } from '@nestjs/common';
import { UserReq } from '../../../auth/types/user-req.type';
import { UserDto } from '../../dto/user.dto';

@Injectable({ scope: Scope.REQUEST })
export class UserContext {
  private user: UserReq;

  async setUser(user: UserReq) {
    await Promise.resolve((this.user = user));

    return this.getUser();
  }

  async clearUser() {
    await Promise.resolve((this.user = undefined));
  }

  getUser(): UserReq {
    this.validateUser();

    return this.user;
  }

  getSub(): UserReq['sub'] {
    this.validateUser();

    return this.user.sub;
  }

  getCognitoId(): UserDto['cognitoId'] {
    this.validateUser();

    return this.user.cognitoId;
  }

  getUsername(): UserReq['cognitoUsername'] {
    this.validateUser();

    return this.user.cognitoUsername;
  }

  getID(parentAccess: boolean = false): UserDto['id'] {
    this.validateUser();

    if (parentAccess && this.user.studentId) {
      return this.user.studentId;
    }

    return this.user.id;
  }

  getUserTypeId(): UserDto['userType']['id'] {
    this.validateUser();

    return this.user.userType;
  }

  validateUser() {
    if (!this.user) {
      throw new UnauthorizedException('User not found in the request context');
    }
  }
}
