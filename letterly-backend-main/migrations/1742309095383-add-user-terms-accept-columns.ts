import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUserTermsAcceptColumns1742309095383
  implements MigrationInterface
{
  name = 'AddUserTermsAcceptColumns1742309095383';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" ADD "termsAcceptedAt" TIMESTAMP WITH TIME ZONE`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD "smsAcceptedAt" TIMESTAMP WITH TIME ZONE`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "smsAcceptedAt"`);
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "termsAcceptedAt"`);
  }
}
