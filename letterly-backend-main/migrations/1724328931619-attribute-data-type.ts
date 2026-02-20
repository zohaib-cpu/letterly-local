import { MigrationInterface, QueryRunner } from 'typeorm';
import { ATTRIBUTE_DATA_TYPE } from '../src/user/constants/attribute-data-type.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class AttributeDataType1724328931619 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(ATTRIBUTE_DATA_TYPE)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `INSERT INTO public.${DB_TABLES.ATTRIBUTE_DATA_TYPE} (id, code, "languageId", "dataTypeName") VALUES (${ATTRIBUTE_DATA_TYPE[key]}, '${key}', 1, '${key}');`,
        );
      });
  }

  public async down(): Promise<void> {}
}
