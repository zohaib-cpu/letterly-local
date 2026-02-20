import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserCourseClassIds1739460080515 implements MigrationInterface {
  name = 'UserCourseClassIds1739460080515';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "course" ADD "classSelectorName" character varying`,
    );
    await queryRunner.query(`ALTER TABLE "user_course" ADD "classIds" text`);
    await queryRunner.query(
      `ALTER TABLE "course" ALTER COLUMN "classSelector" SET DEFAULT '4'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "course" ALTER COLUMN "classSelector" SET DEFAULT '1'`,
    );
    await queryRunner.query(`ALTER TABLE "user_course" DROP COLUMN "classIds"`);
    await queryRunner.query(
      `ALTER TABLE "course" DROP COLUMN "classSelectorName"`,
    );
  }
}
