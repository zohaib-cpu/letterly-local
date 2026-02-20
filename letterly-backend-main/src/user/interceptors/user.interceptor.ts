import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  Scope,
} from '@nestjs/common';
import * as Sentry from '@sentry/nestjs';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { DataSource } from 'typeorm';
import { IS_PUBLIC_KEY } from '../../auth/decorators/is-public.decorator';
import { UserContext } from '../services/user/user-context.service';
@Injectable({ scope: Scope.REQUEST })
export class UserInterceptor implements NestInterceptor {
  constructor(
    private dataSource: DataSource,
    private userContext: UserContext,
  ) {}

  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();
    const isPublic = Reflect.getMetadata(IS_PUBLIC_KEY, context.getHandler());

    if (!isPublic && request.user) {
      await this.userContext.setUser(request.user);
    }

    if (request?.user?.id) {
      Sentry.addBreadcrumb({
        category: 'user',
        message: `User details for ${request?.user?.id}`,
        data: {
          id: request?.user?.id,
          email: request?.user?.email,
          phone: request?.user?.phone,
          cognitoId: request?.user?.cognitoId,
        },
        level: 'info',
      });
    }

    if (request?.user?.studentId) {
      Sentry.addBreadcrumb({
        category: 'student',
        message: `Student details [possibly parent scope] for ${request?.user?.studentId}`,
        level: 'info',
        data: {
          id: request?.user?.studentId,
        },
      });
    }

    return next.handle().pipe(
      tap(() => {
        if (!isPublic) {
          this.userContext.clearUser();
        }
      }),
    );
  }
}
