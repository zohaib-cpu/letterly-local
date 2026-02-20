import { MigrationInterface, QueryRunner } from 'typeorm';

export class Deployment1725030957134 implements MigrationInterface {
  name = 'Deployment1725030957134';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" RENAME COLUMN "globalAccessCode" TO "globalToken"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" RENAME CONSTRAINT "UQ_f975dde0ec675e6dca0d13e3204" TO "UQ_433dd85a4be12066850c1139046"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_phone" ALTER COLUMN "phoneNumber" DROP NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_phone" ALTER COLUMN "phoneNumber" SET NOT NULL`,
    );

    await queryRunner.query(
      `ALTER TABLE "user" RENAME CONSTRAINT "UQ_433dd85a4be12066850c1139046" TO "UQ_f975dde0ec675e6dca0d13e3204"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" RENAME COLUMN "globalToken" TO "globalAccessCode"`,
    );
  }
}
