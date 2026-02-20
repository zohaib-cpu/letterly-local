import { applyDecorators, UseInterceptors } from '@nestjs/common';
import { OrganizationInterceptor } from '../interceptors/organization.interceptor';
import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { ApiParam } from '@nestjs/swagger';
import { OrganizationDto } from '../dto/organization/organization.dto';

export function UseOrganization() {
  return applyDecorators(
    UseInterceptors(OrganizationInterceptor),
    ApiParam({
      name: 'organization',
      type: 'string',
      description: 'Organization slug',
      example: 'test',
    }),
  );
}

export const OrganizationId = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.organization.id as number;
  },
);

export const OrganizationSlug = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.organization.organizationShortName as string;
  },
);

export const Organization = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.organization as OrganizationDto;
  },
);
