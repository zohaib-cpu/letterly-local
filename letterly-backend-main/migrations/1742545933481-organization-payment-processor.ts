import { MigrationInterface, QueryRunner } from 'typeorm';

export class OrganizationPaymentProcessor1742545933481
  implements MigrationInterface
{
  name = 'OrganizationPaymentProcessor1742545933481';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "payment_processor" ADD "secretKey" character varying NOT NULL DEFAULT '-'`,
    );
    await queryRunner.query(
      `ALTER TABLE "payment_processor" ADD "webhookSecret" character varying NOT NULL DEFAULT '-'`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" ADD "allowPurchase" boolean NOT NULL DEFAULT true`,
    );
    await queryRunner.query(
      `ALTER TABLE "payment_processor" DROP CONSTRAINT "FK_53d046809a5432707bfaa7f666a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "payment_processor" ALTER COLUMN "paymentProcessorName" SET DEFAULT 'Stripe'`,
    );
    await queryRunner.query(
      `ALTER TABLE "payment_processor" ADD CONSTRAINT "UQ_53d046809a5432707bfaa7f666a" UNIQUE ("organizationId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" ALTER COLUMN "color" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "payment_processor" ADD CONSTRAINT "FK_53d046809a5432707bfaa7f666a" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "payment_processor" DROP CONSTRAINT "FK_53d046809a5432707bfaa7f666a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" ALTER COLUMN "color" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "payment_processor" DROP CONSTRAINT "UQ_53d046809a5432707bfaa7f666a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "payment_processor" ALTER COLUMN "paymentProcessorName" DROP DEFAULT`,
    );
    await queryRunner.query(
      `ALTER TABLE "payment_processor" ADD CONSTRAINT "FK_53d046809a5432707bfaa7f666a" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" DROP COLUMN "allowPurchase"`,
    );
    await queryRunner.query(
      `ALTER TABLE "payment_processor" DROP COLUMN "webhookSecret"`,
    );
    await queryRunner.query(
      `ALTER TABLE "payment_processor" DROP COLUMN "secretKey"`,
    );
  }
}
