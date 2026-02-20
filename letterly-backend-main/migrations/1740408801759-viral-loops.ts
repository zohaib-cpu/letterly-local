import { MigrationInterface, QueryRunner } from 'typeorm';

export class ViralLoops1740408801759 implements MigrationInterface {
  name = 'ViralLoops1740408801759';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" ADD "viralLoopsReferrer" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD "viralLoopsInvited" boolean`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD "viralLoopsPurchaser" boolean DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD "viralLoopsReferralCode" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" DROP COLUMN "viralLoopsPurchaser"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP COLUMN "viralLoopsInvited"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP COLUMN "viralLoopsReferrer"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP COLUMN "viralLoopsReferralCode"`,
    );
  }
}
