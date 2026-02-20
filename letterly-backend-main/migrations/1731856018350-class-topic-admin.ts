import { MigrationInterface, QueryRunner } from 'typeorm';

export class ClassTopicAdmin1731856018350 implements MigrationInterface {
  name = 'ClassTopicAdmin1731856018350';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "class_topic" ADD "draft" boolean NOT NULL DEFAULT true`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" ADD "order" integer NOT NULL DEFAULT '0'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "class_topic" DROP COLUMN "order"`);
    await queryRunner.query(`ALTER TABLE "class_topic" DROP COLUMN "draft"`);
  }
}
