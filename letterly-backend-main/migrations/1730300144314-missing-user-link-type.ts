import { MigrationInterface, QueryRunner } from 'typeorm';
import { USER_LINK_TYPE } from '../src/user/constants/user-link-type.constant';
import { DB_TABLES } from '../src/config/db-tables';
import { RELATIONSHIP_TYPE } from '../src/user/constants/relationship-type.constant';

export class MissingUserLinkType1730300144314 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const userLinkTypeKeys = Object.keys(USER_LINK_TYPE).filter((v) =>
      isNaN(Number(v)),
    );

    // Reset code to random string to avoid unique constraint errors
    await queryRunner.query(`
      UPDATE ${DB_TABLES.USER_LINK_TYPE} SET code = 'temp_' || md5(random()::text);
    `);

    await queryRunner.query(`
      UPDATE ${DB_TABLES.USER_LINK_TYPE} SET "userLinkType" = 'temp_' || md5(random()::text);
    `);

    for (const key of userLinkTypeKeys) {
      const [student, relation] = key.split(/_(.+)/);
      let householdMember = true;

      if (['COACH', 'TEACHER', 'CLASS', 'CLASS_TOPIC'].includes(relation)) {
        householdMember = false;
      }

      // Check if USER_LINK_TYPE already exists
      const userLinkType = await queryRunner.query(`
        SELECT * FROM ${DB_TABLES.USER_LINK_TYPE} WHERE id = ${USER_LINK_TYPE[key]};
      `);

      // If it does, we must update data
      if (userLinkType.length > 0) {
        await queryRunner.query(`
            UPDATE ${DB_TABLES.USER_LINK_TYPE} SET "relationshipTypeId" = (SELECT id FROM ${DB_TABLES.USER_RELATIONSHIP_TYPE} WHERE code = '${relation}'), "householdMember" = ${householdMember}, description = '${key}', "userLinkType" = '${key}', code = '${key}' WHERE id = ${USER_LINK_TYPE[key]};
          `);
      } else {
        await queryRunner.query(`
          INSERT INTO ${DB_TABLES.USER_LINK_TYPE} (id, code, "userLinkType", "relationshipTypeId", "householdMember", description) VALUES (${USER_LINK_TYPE[key]}, '${key}', '${key}', (SELECT id FROM ${DB_TABLES.USER_RELATIONSHIP_TYPE} WHERE code = '${relation}'), ${householdMember}, '${key}');
        `);
      }
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
