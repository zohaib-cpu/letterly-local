import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { decrypt } from '../../util/encryption.util';

@Injectable()
export class WordpressTokenGuard implements CanActivate {
  constructor(
    private configService: ConfigService,
    @InjectDataSource() private dataSource: DataSource,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = request.headers['x-wordpress-token'];

    if (!token) {
      throw new ForbiddenException('WordPress token is required');
    }

    let key = this.configService.get('WORDPRESS_IN_API_KEY');

    if (
      request.params.organization &&
      request.params.organization !== 'undefined' &&
      request.params.organization !== 'organizations' &&
      request.params.organization !== '{organization}'
    ) {
      const organization = await this.dataSource.query(
        `SELECT "wordpressInApiKey" FROM "organization" WHERE "organizationShortName" = $1 LIMIT 1`,
        [request.params.organization],
      );

      if (
        organization &&
        organization.length > 0 &&
        organization[0].wordpressInApiKey
      ) {
        const temporaryKey = decrypt(organization[0].wordpressInApiKey);

        if (temporaryKey && temporaryKey !== '-not-set-') {
          key = temporaryKey;
        }
      }
    }

    if (token !== key) {
      throw new ForbiddenException('Invalid WordPress token');
    }

    return true;
  }
}
