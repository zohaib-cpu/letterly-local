import { MigrationInterface, QueryRunner } from 'typeorm';

export class VideoAssignmentsTypeFields1762258525313
  implements MigrationInterface
{
  name = 'VideoAssignmentsTypeFields1762258525313';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "submission" ADD "internalNotes" text`,
    );
    await queryRunner.query(`ALTER TABLE "submission" ADD "feedbackText" text`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "submission" DROP COLUMN "feedbackText"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission" DROP COLUMN "internalNotes"`,
    );
  }
}
