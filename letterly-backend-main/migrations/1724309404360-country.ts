import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class Country1724309404360 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `
INSERT INTO public.${DB_TABLES.COUNTRY} (id, code, "countryName", "countryCode", "languageId") VALUES (1, 'USA', 'United States', 'US', 1);
INSERT INTO public.${DB_TABLES.COUNTRY} (id, code, "countryName", "countryCode", "languageId") VALUES (2, 'CHN', 'China', 'CH', 1);
      `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
