import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserChanges1730312174634 implements MigrationInterface {
  name = 'UserChanges1730312174634';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "household" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "household" ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "household" ADD "deletedAt" TIMESTAMP`,
    );
    await queryRunner.query(`DROP INDEX "public"."org_household_UNIQUE"`);
    await queryRunner.query(
      `ALTER TABLE "household" DROP CONSTRAINT "UQ_1e622027e5d63b293969dbeebfe"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_household_UNIQUE" ON "household" ("organizationId", "householdName") `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "public"."org_household_UNIQUE"`);
    await queryRunner.query(
      `ALTER TABLE "household" ADD CONSTRAINT "UQ_1e622027e5d63b293969dbeebfe" UNIQUE ("householdName")`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_household_UNIQUE" ON "household" ("householdName", "organizationId") `,
    );
    await queryRunner.query(`ALTER TABLE "household" DROP COLUMN "deletedAt"`);
    await queryRunner.query(`ALTER TABLE "household" DROP COLUMN "updatedAt"`);
    await queryRunner.query(`ALTER TABLE "household" DROP COLUMN "createdAt"`);
  }
}
