import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserHousehold1729795598342 implements MigrationInterface {
  name = 'UserHousehold1729795598342';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "household" ("id" BIGSERIAL NOT NULL, "householdName" character varying(255) NOT NULL, "organizationId" bigint, "languageId" bigint, CONSTRAINT "UQ_1e622027e5d63b293969dbeebfe" UNIQUE ("householdName"), CONSTRAINT "PK_26e9111eab2b8908fefe3c645f5" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_household_UNIQUE" ON "household" ("organizationId", "householdName") `,
    );
    await queryRunner.query(`ALTER TABLE "user" ADD "householdId" bigint`);
    await queryRunner.query(
      `ALTER TABLE "household" ADD CONSTRAINT "FK_f48625393c77b09854bda406180" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "household" ADD CONSTRAINT "FK_98081e969862d835dc6123fae6d" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_361360a1c3555b48b6c77a7c7e7" FOREIGN KEY ("householdId") REFERENCES "household"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_361360a1c3555b48b6c77a7c7e7"`,
    );
    await queryRunner.query(
      `ALTER TABLE "household" DROP CONSTRAINT "FK_98081e969862d835dc6123fae6d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "household" DROP CONSTRAINT "FK_f48625393c77b09854bda406180"`,
    );

    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "householdId"`);
    await queryRunner.query(`DROP INDEX "public"."org_household_UNIQUE"`);
    await queryRunner.query(`DROP TABLE "household"`);
  }
}
