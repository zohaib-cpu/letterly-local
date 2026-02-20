import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  BadRequestException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { DataSource } from 'typeorm';
import { OrganizationContext } from '../services/organization-context.service';
import { OrganizationService } from '../services/organization.service';
import * as Sentry from '@sentry/node';

@Injectable()
export class OrganizationInterceptor implements NestInterceptor {
  constructor(
    private organizationContext: OrganizationContext,
    private organizationService: OrganizationService,
    private dataSource: DataSource,
  ) {}

  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    // Skip organization validation for .well-known routes
    if (request.url && request.url.includes('.well-known')) {
      return next.handle();
    }

    if ('organization' in request.params) {
      const rawOrganization = request.params.organization;

      if (
        !rawOrganization ||
        rawOrganization === '{organization}' ||
        rawOrganization === 'organizations'
      ) {
        throw new BadRequestException('Organization parameter is required');
      }

      if (!/^[a-zA-Z0-9_-]*$/.test(rawOrganization)) {
        throw new BadRequestException('Organization must be a valid string');
      }

      const organization =
        await this.organizationService.findOneBySlug(rawOrganization);

      if (!organization) {
        throw new BadRequestException(
          'Organization must exists in the database',
        );
      }

      Sentry.addBreadcrumb({
        category: 'organization',
        message: `Organization details for ${organization?.id.toString()}`,
        level: 'info',
        data: {
          id: organization?.id,
          shortName: organization?.organizationShortName,
          name: organization?.organizationName,
        },
      });

      this.organizationContext.setOrganization(organization);

      request['organization'] = organization;

      return next.handle().pipe(tap(() => {}));
    }

    return next.handle().pipe();
  }
}
