// Import required modules
import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable()
export class ReqLoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP_REQUEST');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // Extract request and response objects
    const req = context.switchToHttp().getRequest();
    const res = context.switchToHttp().getResponse();

    // Record current timestamp
    const now = Date.now();

    // Determine if in production
    const isProduction =
      process.env.DB_HOST?.toLowerCase()?.includes('stage') ||
      process.env.NODE_ENV !== 'dev';

    return next.handle().pipe(
      tap(() => {
        // Construct log message with elapsed time when request completes
        const logMessage =
          `[${req.method}] | [u:${req.user?.id || 'anonymous'}] | [${res.statusCode}] | ${req.url} | ` +
          (isProduction
            ? '[hidden]'
            : `QUERY - ${JSON.stringify(req.query)} | PARAMS - ${JSON.stringify(req.params)} | BODY - ${JSON.stringify(req.body)} `) +
          ` | ${Date.now() - now} ms`;

        // Log request details on success
        req.url && this.logger.log(logMessage);
      }),
      catchError((error) => {
        // Construct log message with elapsed time when error occurs
        const logMessage =
          `[${req.method}] | [u:${req.user?.id || 'anonymous'}] | [${res.statusCode}] | ${req.url} | ` +
          (isProduction
            ? '[hidden]'
            : `QUERY - ${JSON.stringify(req.query)} | PARAMS - ${JSON.stringify(req.params)} | BODY - ${JSON.stringify(req.body)} `) +
          ` | ${Date.now() - now} ms`;

        // Log request details on error
        req.url && this.logger.log(logMessage);
        throw error;
      }),
    );
  }
}
