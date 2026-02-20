import { MigrationInterface, QueryRunner } from 'typeorm';

export class CourseActiveFlag1737111437054 implements MigrationInterface {
  name = 'CourseActiveFlag1737111437054';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "course" ADD "active" boolean NOT NULL DEFAULT true`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "course" DROP COLUMN "active"`);
  }
}
