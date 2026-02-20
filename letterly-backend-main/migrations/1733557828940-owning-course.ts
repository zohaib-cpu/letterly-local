import { MigrationInterface, QueryRunner } from 'typeorm';

export class OwningCourse1733557828940 implements MigrationInterface {
  name = 'OwningCourse1733557828940';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "course" ADD "owningCourseId" bigint`);
    await queryRunner.query(
      `ALTER TABLE "course" ADD CONSTRAINT "FK_623c6a3d7f47f0722dbb84fb9e8" FOREIGN KEY ("owningCourseId") REFERENCES "course"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "course" DROP CONSTRAINT "FK_623c6a3d7f47f0722dbb84fb9e8"`,
    );
    await queryRunner.query(
      `ALTER TABLE "course" DROP COLUMN "owningCourseId"`,
    );
  }
}
