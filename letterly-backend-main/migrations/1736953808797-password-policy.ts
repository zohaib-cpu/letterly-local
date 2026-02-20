import { MigrationInterface, QueryRunner } from 'typeorm';

export class PasswordPolicy1736953808797 implements MigrationInterface {
  name = 'PasswordPolicy1736953808797';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "password_policy" ("id" BIGSERIAL NOT NULL, "name" character varying(255) NOT NULL, "description" character varying(255), "userTypeId" bigint NOT NULL, "minLength" integer NOT NULL DEFAULT '8', "maxLength" integer DEFAULT '128', "minLowerCase" integer NOT NULL DEFAULT '1', "minUpperCase" integer NOT NULL DEFAULT '1', "minNumbers" integer, "minSpecialCharacters" integer, CONSTRAINT "REL_acb05ced927c7b7ff6f8988d5b" UNIQUE ("userTypeId"), CONSTRAINT "PK_1a82863349cfb14ac856dd5761e" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "password_policy" ADD CONSTRAINT "FK_acb05ced927c7b7ff6f8988d5ba" FOREIGN KEY ("userTypeId") REFERENCES "user_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `INSERT INTO "password_policy" ("id", "name", "description", "userTypeId", "minLength", "maxLength", "minLowerCase", "minUpperCase", "minNumbers", "minSpecialCharacters") VALUES (1, 'Policy for ADMINISTRATOR', 'Password policy added for ADMINISTRATOR', 0, 8, 128, 1, 1, 1, 1);
        INSERT INTO "password_policy" ("id", "name", "description", "userTypeId", "minLength", "maxLength", "minLowerCase", "minUpperCase", "minNumbers", "minSpecialCharacters") VALUES (2, 'Policy for STUDENT', 'Password policy added for STUDENT', 1, 8, 128, 1, 1, 1, 1);
        INSERT INTO "password_policy" ("id", "name", "description", "userTypeId", "minLength", "maxLength", "minLowerCase", "minUpperCase", "minNumbers", "minSpecialCharacters") VALUES (3, 'Policy for COACH', 'Password policy added for COACH', 2, 8, 128, 1, 1, 1, 1);
        INSERT INTO "password_policy" ("id", "name", "description", "userTypeId", "minLength", "maxLength", "minLowerCase", "minUpperCase", "minNumbers", "minSpecialCharacters") VALUES (4, 'Policy for MASTER_COACH', 'Password policy added for MASTER_COACH', 3, 8, 128, 1, 1, 1, 1);
        INSERT INTO "password_policy" ("id", "name", "description", "userTypeId", "minLength", "maxLength", "minLowerCase", "minUpperCase", "minNumbers", "minSpecialCharacters") VALUES (5, 'Policy for PARENT', 'Password policy added for PARENT', 4, 8, 128, 1, 1, 1, 1);
        INSERT INTO "password_policy" ("id", "name", "description", "userTypeId", "minLength", "maxLength", "minLowerCase", "minUpperCase", "minNumbers", "minSpecialCharacters") VALUES (6, 'Policy for GUARDIAN', 'Password policy added for GUARDIAN', 5, 8, 128, 1, 1, 1, 1);
        INSERT INTO "password_policy" ("id", "name", "description", "userTypeId", "minLength", "maxLength", "minLowerCase", "minUpperCase", "minNumbers", "minSpecialCharacters") VALUES (7, 'Policy for TEACHER', 'Password policy added for TEACHER', 6, 8, 128, 1, 1, 1, 1);`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM "public"."password_policy"`);
    await queryRunner.query(
      `ALTER TABLE "password_policy" DROP CONSTRAINT "FK_acb05ced927c7b7ff6f8988d5ba"`,
    );
    await queryRunner.query(`DROP TABLE "password_policy"`);
  }
}
