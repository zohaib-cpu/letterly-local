import { MigrationInterface, QueryRunner } from 'typeorm';

export class PossibleAnswers1735820095237 implements MigrationInterface {
  name = 'PossibleAnswers1735820095237';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_question" ADD "possibleAnswers" text`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_question" DROP COLUMN "possibleAnswers"`,
    );
  }
}
