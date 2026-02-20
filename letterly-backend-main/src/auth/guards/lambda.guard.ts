import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class LambdaGuard implements CanActivate {
  constructor(private configService: ConfigService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = request.headers['x-lambda-token'];
    const key = this.configService.get('LAMBDA_API_KEY');

    if (!token || token !== key) {
      throw new ForbiddenException('Invalid token');
    }

    return true;
  }
}
