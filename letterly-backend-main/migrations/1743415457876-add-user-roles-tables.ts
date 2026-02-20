import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUserRolesTables1743415457876 implements MigrationInterface {
  name = 'AddUserRolesTables1743415457876';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Add super administrator user type
    await queryRunner.query(
      `INSERT INTO "public"."user_type" ("id", "code", "userType") VALUES (8, 'SUPER_ADMINISTRATOR', 'SUPER_ADMINISTRATOR') ON CONFLICT ("id") DO UPDATE SET "code" = EXCLUDED."code", "userType" = EXCLUDED."userType"`,
    );

    await queryRunner.query(
      `CREATE TABLE "user_role_type" ("id" BIGSERIAL NOT NULL, "roleTypeCode" character varying(255) NOT NULL, "roleTypeName" character varying(255) NOT NULL, "order" SERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "languageId" bigint, CONSTRAINT "UQ_a2cbff5c61acde8374a3c39df17" UNIQUE ("roleTypeCode"), CONSTRAINT "UQ_79c0c4250a57d05150d70f52d35" UNIQUE ("roleTypeName"), CONSTRAINT "PK_94ce4d6049bb93eaa3316f146f4" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "user_role_type_order_role_type_name_idx" ON "user_role_type" ("order", "roleTypeName") `,
    );
    await queryRunner.query(
      `CREATE TABLE "user_role" ("id" BIGSERIAL NOT NULL, "contextId" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "userRoleTypeId" bigint, "userId" bigint, "creationUserId" bigint, CONSTRAINT "PK_fb2e442d14add3cefbdf33c4561" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "user_id_user_role_type_id_UNIQUE" ON "user_role" ("userId", "userRoleTypeId") `,
    );
    await queryRunner.query(
      `CREATE INDEX "user_role_type_sort_idx" ON "user_role" ("userId", "userRoleTypeId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "user_role_type" ADD CONSTRAINT "FK_f54b7b8289054a7e29b8db078da" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_role" ADD CONSTRAINT "FK_fbf79732f3e421f65b93587214b" FOREIGN KEY ("userRoleTypeId") REFERENCES "user_role_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_role" ADD CONSTRAINT "FK_ab40a6f0cd7d3ebfcce082131fd" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_role" ADD CONSTRAINT "FK_70496858fbabd15a863e9477f25" FOREIGN KEY ("creationUserId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );

    // Add user role types
    await queryRunner.query(
      `INSERT INTO "public"."user_role_type" ("id", "roleTypeCode", "roleTypeName", "order", "languageId") VALUES 
      (1, 'LETTERLY_ADMINISTRATOR', 'Letterly Administrator', 1, 1),
      (2, 'SUPER_ADMINISTRATOR', 'Local Super Administrator', 2, 1),
      (3, 'ADMINISTRATOR', 'Local Administrator', 3, 1), 
      (4, 'STUDENT', 'Student', 4, 1),
      (5, 'COACH', 'Coach', 5, 1),
      (6, 'TEACHER', 'Teacher', 6, 1)
      ON CONFLICT ("id") DO UPDATE SET "roleTypeCode" = EXCLUDED."roleTypeCode", "roleTypeName" = EXCLUDED."roleTypeName", "order" = EXCLUDED."order", "languageId" = EXCLUDED."languageId"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM "public"."user_type" WHERE "id" = 8`);

    await queryRunner.query(
      `DELETE FROM "public"."user_role_type" WHERE "id" IN (1, 2, 3, 4, 5, 6)`,
    );

    await queryRunner.query(
      `ALTER TABLE "user_role" DROP CONSTRAINT "FK_70496858fbabd15a863e9477f25"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_role" DROP CONSTRAINT "FK_ab40a6f0cd7d3ebfcce082131fd"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_role" DROP CONSTRAINT "FK_fbf79732f3e421f65b93587214b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_role_type" DROP CONSTRAINT "FK_f54b7b8289054a7e29b8db078da"`,
    );
    await queryRunner.query(`DROP INDEX "public"."user_role_type_sort_idx"`);
    await queryRunner.query(
      `DROP INDEX "public"."user_id_user_role_type_id_UNIQUE"`,
    );
    await queryRunner.query(`DROP TABLE "user_role"`);
    await queryRunner.query(
      `DROP INDEX "public"."user_role_type_order_role_type_name_idx"`,
    );
    await queryRunner.query(`DROP TABLE "user_role_type"`);
  }
}
