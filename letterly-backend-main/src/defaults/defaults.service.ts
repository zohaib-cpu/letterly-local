import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';
import { DB_TABLES } from '../config/db-tables';
@Injectable()
export class DefaultsService {
  constructor(
    private readonly configService: ConfigService,
    private readonly dataSource: DataSource,
  ) {}

  async getFrontendUrl(organizationSlug: string): Promise<string> {
    if (organizationSlug === 'letterly' || organizationSlug === 'test') {
      return this.configService.get<string>('FRONTEND_URL');
    }

    const organization = await this.dataSource.query(
      `SELECT "frontendUrl" FROM ${DB_TABLES.ORGANIZATION} WHERE "organizationShortName" = $1 LIMIT 1;`,
      [organizationSlug],
    );

    if (
      !organization ||
      organization.length === 0 ||
      !organization[0]?.frontendUrl ||
      organization[0]?.frontendUrl === ''
    ) {
      return this.configService.get<string>('FRONTEND_URL');
    }

    return organization[0].frontendUrl;
  }
}
