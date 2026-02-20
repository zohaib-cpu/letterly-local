import { MigrationInterface, QueryRunner } from 'typeorm';

export class AssignmentsWordLimits1757512319071 implements MigrationInterface {
  name = 'AssignmentsWordLimits1757512319071';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD "essayWordLimitMin" integer NOT NULL DEFAULT '100'`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD "essayWordLimitMax" integer NOT NULL DEFAULT '2000'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP COLUMN "essayWordLimitMax"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP COLUMN "essayWordLimitMin"`,
    );
  }
}
