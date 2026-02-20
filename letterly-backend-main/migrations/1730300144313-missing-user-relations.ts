import { MigrationInterface, QueryRunner } from 'typeorm';
import { USER_LINK_TYPE } from '../src/user/constants/user-link-type.constant';
import { DB_TABLES } from '../src/config/db-tables';
import { RELATIONSHIP_TYPE } from '../src/user/constants/relationship-type.constant';

export class MissingUserRelations1730300144313 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // As a first step, we need to add the missing user relationship types
    const relationshipTypeKeys = Object.keys(RELATIONSHIP_TYPE).filter((v) =>
      isNaN(Number(v)),
    );

    for (const key of relationshipTypeKeys) {
      const relationshipType = await queryRunner.query(`
        SELECT * FROM ${DB_TABLES.USER_RELATIONSHIP_TYPE} WHERE id = ${RELATIONSHIP_TYPE[key]};
      `);

      if (relationshipType.length > 0) {
        await queryRunner.query(`
          UPDATE ${DB_TABLES.USER_RELATIONSHIP_TYPE} SET code = '${key}', "relationshipType" = '${key.toLocaleLowerCase()}', "description" = '${key.toLocaleLowerCase()}' WHERE id = ${RELATIONSHIP_TYPE[key]};
        `);
      } else {
        await queryRunner.query(`
          INSERT INTO ${DB_TABLES.USER_RELATIONSHIP_TYPE} (id, code, "relationshipType", "description") VALUES (${RELATIONSHIP_TYPE[key]}, '${key}', '${key.toLocaleLowerCase()}', '${key.toLocaleLowerCase()}');
        `);
      }
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
