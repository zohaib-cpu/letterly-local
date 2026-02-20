import { MigrationInterface, QueryRunner } from 'typeorm';
import { PUBLICATION_TYPE } from '../src/assignments/constants/publication-type.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class PublicationType1724329650059 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(PUBLICATION_TYPE)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `INSERT INTO public.${DB_TABLES.PUBLICATION_TYPE} (id, "languageId", "publicationType") VALUES (${PUBLICATION_TYPE[key]}, 1, '${key}');`,
        );
      });
  }

  public async down(): Promise<void> {}
}
