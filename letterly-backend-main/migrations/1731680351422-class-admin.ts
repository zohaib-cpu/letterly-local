import { MigrationInterface, QueryRunner } from 'typeorm';

export class ClassAdmin1731680351422 implements MigrationInterface {
  name = 'ClassAdmin1731680351422';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "class" ADD "archived" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD "order" integer NOT NULL DEFAULT '0'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "class" DROP COLUMN "order"`);
    await queryRunner.query(`ALTER TABLE "class" DROP COLUMN "archived"`);
  }
}
