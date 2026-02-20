import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserLinkTo1724937215362 implements MigrationInterface {
  name = 'UserLinkTo1724937215362';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_link" DROP CONSTRAINT "FK_f741c5ab3cd90afc2f7aab1de46"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_phone" ALTER COLUMN "phoneNumber" DROP NOT NULL`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_01a0d879059a483b4de4c9a136"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_link" ALTER COLUMN "toId" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_link" DROP CONSTRAINT "REL_f741c5ab3cd90afc2f7aab1de4"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_01a0d879059a483b4de4c9a136" ON "user_link" ("fromId", "toId", "userLinkTypeId") `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_01a0d879059a483b4de4c9a136"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_link" ADD CONSTRAINT "REL_f741c5ab3cd90afc2f7aab1de4" UNIQUE ("toId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_link" ALTER COLUMN "toId" DROP NOT NULL`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_01a0d879059a483b4de4c9a136" ON "user_link" ("fromId", "toId", "userLinkTypeId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "user_phone" ALTER COLUMN "phoneNumber" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_link" ADD CONSTRAINT "FK_f741c5ab3cd90afc2f7aab1de46" FOREIGN KEY ("toId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
