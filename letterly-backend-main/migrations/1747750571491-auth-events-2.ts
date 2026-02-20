import { MigrationInterface, QueryRunner } from 'typeorm';

export class AuthEvents21747750571491 implements MigrationInterface {
  name = 'AuthEvents21747750571491';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "auth_event" DROP COLUMN "createdAt"`);
    await queryRunner.query(
      `ALTER TABLE "auth_event" ADD "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "auth_event" DROP COLUMN "createdAt"`);
    await queryRunner.query(
      `ALTER TABLE "auth_event" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
  }
}
