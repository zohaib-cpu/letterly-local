import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { ThrottlerException } from '@nestjs/throttler';
import { Request, Response } from 'express';
import { UrlException } from '../../url/exceptions/urlException.exception';
import * as Sentry from '@sentry/nestjs';
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger('AllExceptionsFilter');

  // @SentryExceptionCaptured()
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = 'getStatus' in exception ? exception.getStatus() : 500;

    if (exception instanceof UrlException) {
      response.status(404).send();
      this.logger.error('Url shortener:', exception.message);
      return;
    }

    let message: any = exception.message;

    const arrayExceptions = [
      { name: 'NotAuthorizedException', status: 401 },
      { name: 'UserNotFoundException', status: 404 },
      { name: 'InvalidParameterException', status: 400 },
      { name: 'PasswordResetRequiredException', status: 403 },
      { name: 'UserNotConfirmedException', status: 403 },
      { name: 'UsernameExistsException', status: 409 },
      { name: 'CodeMismatchException', status: 400 },
      { name: 'ExpiredCodeException', status: 400 },
      { name: 'LimitExceededException', status: 429 },
      { name: 'TooManyRequestsException', status: 429 },
      { name: 'InternalErrorException', status: 500 },
      { name: 'ServiceUnavailableException', status: 503 },
      { name: 'InvalidPasswordException', status: 400 },
      { name: 'InvalidRefreshTokenException', status: 401 },
      { name: 'MFAMethodNotFoundException', status: 400 },
      { name: 'InvalidLambdaResponseException', status: 500 },
      { name: 'AliasExistsException', status: 409 },
      { name: 'ResourceNotFoundException', status: 404 },
      { name: 'InvalidUserPoolConfigurationException', status: 500 },
      { name: 'UnexpectedLambdaException', status: 500 },
      { name: 'UserLambdaValidationException', status: 400 },
      { name: 'ThrottlerException', status: 429 },
    ];

    // Default values
    let responseStatus = status;

    // Check if the exception matches one of the predefined exceptions
    const exceptionName = (exception as any).name;
    const matchedException = arrayExceptions.find(
      (ex) => ex.name === exceptionName,
    );

    if (matchedException) {
      responseStatus = matchedException.status;
    }

    if (exception instanceof HttpException) {
      // @ts-expect-error - We know about this one
      message = exception?.getResponse()?.message || 'Internal server error';
    }

    if (exception instanceof ThrottlerException) {
      message = 'Too Many Requests';
    }

    this.logger.error('❌ ERROR: ❌');

    let route = 'no route';
    let url = 'no url';
    let method = 'no method';

    if (request) {
      if (request.route) {
        route = request.route.path;
      }

      if (request.url) {
        url = request.url;
      }

      if (request.method) {
        method = request.method;
      }
    }

    if (!(exception instanceof NotFoundException)) {
      Sentry.captureException(exception);
    }

    this.logger.error(`Method: ${method} | Route: ${route} | URL: ${url}`);
    this.logger.error(exception, exception.stack);

    response.status(responseStatus).json({
      message: message,
      error: matchedException?.name || exception.name,
      statusCode: responseStatus,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}
