import { MigrationInterface, QueryRunner } from 'typeorm';

export class OrganizationCognitoIdUnique1724741444847
  implements MigrationInterface
{
  name = 'OrganizationCognitoIdUnique1724741444847';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "UQ_2cc71ba61df80e6fae9450b3a22"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "UQ_01b0f80432b0f90776a2fcc2142"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_2a4c886732825f4c751df206e1" ON "user" ("cognitoUsername", "cognitoId", "organizationId") `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_2a4c886732825f4c751df206e1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "UQ_01b0f80432b0f90776a2fcc2142" UNIQUE ("cognitoId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "UQ_2cc71ba61df80e6fae9450b3a22" UNIQUE ("cognitoUsername")`,
    );
  }
}
