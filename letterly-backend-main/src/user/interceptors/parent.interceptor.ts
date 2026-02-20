import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Scope,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { UserContext } from '../services/user/user-context.service';
import { USER_TYPE } from '../constants/user-type.constant';
import { UserLinkService } from '../services/user-link/user-link.service';

@Injectable({ scope: Scope.REQUEST })
export class ParentInterceptor implements NestInterceptor {
  private readonly logger = new Logger(ParentInterceptor.name);

  constructor(
    private userContext: UserContext,
    private userLinkService: UserLinkService,
  ) {}

  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();
    if (request.user) {
      const studentId = (() => {
        const id = parseInt(
          request.headers['x-parent-student-id'] ?? request.query.studentId,
          10,
        );
        return isNaN(id) ? undefined : id;
      })();

      if (
        (Number(request.user.userType) === Number(USER_TYPE.ADMINISTRATOR) ||
          Number(request.user.userType) ===
            Number(USER_TYPE.SUPER_ADMINISTRATOR) ||
          Number(request.user.userType) ===
            Number(USER_TYPE.LETTERLY_ADMINISTRATOR) ||
          Number(request.user.userType) === Number(USER_TYPE.PARENT) ||
          Number(request.user.userType) === Number(USER_TYPE.GUARDIAN)) &&
        studentId
      ) {
        if (
          request.url.includes('/user-courses') ||
          request.url.includes('/user-payments') ||
          request.url.includes('/promo-codes') ||
          request.url.includes('/payments') ||
          request.method === 'GET'
        ) {
          this.logger.log(`ParentInterceptor: accessing as ${studentId}`);
          // As a first step, make sure that parent has access to the student
          const canAccess = await this.userLinkService.canParentAccessStudent(
            request.user.id,
            studentId,
          );

          if (
            !canAccess &&
            Number(request.user.userType) !== Number(USER_TYPE.ADMINISTRATOR) &&
            Number(request.user.userType) !==
              Number(USER_TYPE.SUPER_ADMINISTRATOR) &&
            Number(request.user.userType) !==
              Number(USER_TYPE.LETTERLY_ADMINISTRATOR)
          ) {
            throw new UnauthorizedException(
              'Student do not exists or parent does not have access to the student',
            );
          }

          request.user.studentId = studentId;
        }
      }
    }

    return next.handle().pipe(tap(() => {}));
  }
}
