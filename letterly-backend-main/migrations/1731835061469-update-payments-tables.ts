import { MigrationInterface, QueryRunner } from 'typeorm';

export class MigrationsUpdatePaymentsTables1731835061469
  implements MigrationInterface
{
  name = 'MigrationsUpdatePaymentsTables1731835061469';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_payment" ADD "paymentPending" boolean NOT NULL DEFAULT true`,
    );
    await queryRunner.query(
      `ALTER TABLE "promo_code" ADD "active" boolean NOT NULL DEFAULT true`,
    );
    await queryRunner.query(
      `ALTER TABLE "promo_code" ADD "validStartDate" TIMESTAMP WITH TIME ZONE NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "promo_code" ADD "validEndDate" TIMESTAMP WITH TIME ZONE`,
    );
    await queryRunner.query(
      `ALTER TABLE "promo_code" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "promo_code" ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "promo_code" ADD "deletedAt" TIMESTAMP`,
    );
    await queryRunner.query(`ALTER TABLE "promo_code" ADD "courseId" bigint`);
    await queryRunner.query(
      `ALTER TABLE "user_payment" ALTER COLUMN "paymentDate" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "promo_code" ADD CONSTRAINT "FK_0bc01df146bb81a23274fa854dd" FOREIGN KEY ("courseId") REFERENCES "course"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "promo_code" DROP CONSTRAINT "FK_0bc01df146bb81a23274fa854dd"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_payment" ALTER COLUMN "paymentDate" SET NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "promo_code" DROP COLUMN "courseId"`);
    await queryRunner.query(`ALTER TABLE "promo_code" DROP COLUMN "deletedAt"`);
    await queryRunner.query(`ALTER TABLE "promo_code" DROP COLUMN "updatedAt"`);
    await queryRunner.query(`ALTER TABLE "promo_code" DROP COLUMN "createdAt"`);
    await queryRunner.query(
      `ALTER TABLE "promo_code" DROP COLUMN "validEndDate"`,
    );
    await queryRunner.query(
      `ALTER TABLE "promo_code" DROP COLUMN "validStartDate"`,
    );
    await queryRunner.query(`ALTER TABLE "promo_code" DROP COLUMN "active"`);
    await queryRunner.query(
      `ALTER TABLE "user_payment" DROP COLUMN "paymentPending"`,
    );
  }
}
