import { MigrationInterface, QueryRunner } from 'typeorm';
import { RELATIONSHIP_TYPE } from '../src/user/constants/relationship-type.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class RelationshipType1724327345817 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(RELATIONSHIP_TYPE)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `INSERT INTO public.${DB_TABLES.USER_RELATIONSHIP_TYPE} (id, code, "relationshipType", "description") VALUES (${RELATIONSHIP_TYPE[key]}, '${key}', '${key.toLowerCase()}', '${key.toLowerCase()}');`,
        );
      });
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    Object.keys(RELATIONSHIP_TYPE)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `DELETE FROM public.${DB_TABLES.USER_RELATIONSHIP_TYPE} WHERE id = ${RELATIONSHIP_TYPE[key]};`,
        );
      });
  }
}
