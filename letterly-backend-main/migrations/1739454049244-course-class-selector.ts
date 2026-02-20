import { MigrationInterface, QueryRunner } from 'typeorm';

export class CourseClassSelector1739454049244 implements MigrationInterface {
  name = 'CourseClassSelector1739454049244';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "course" ADD "classSelector" integer NOT NULL DEFAULT '1'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "course" DROP COLUMN "classSelector"`);
  }
}
