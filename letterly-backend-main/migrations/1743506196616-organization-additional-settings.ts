import { MigrationInterface, QueryRunner } from 'typeorm';

export class OrganizationAdditionalSettings1743506196616
  implements MigrationInterface
{
  name = 'OrganizationAdditionalSettings1743506196616';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "organization" ADD "openAiKey" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" ADD "wordpressApiEnabled" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" ADD "wordpressApiKey" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" ADD "wordpressApiUrl" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" ADD "wordpressInApiKey" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "organization" DROP COLUMN "wordpressInApiKey"`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" DROP COLUMN "wordpressApiUrl"`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" DROP COLUMN "wordpressApiKey"`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" DROP COLUMN "wordpressApiEnabled"`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" DROP COLUMN "openAiKey"`,
    );
  }
}
