import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUserQuestionFieldType1742201594859
  implements MigrationInterface
{
  name = 'AddUserQuestionFieldType1742201594859';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."user_question_fieldtype_enum" AS ENUM('text', 'multiselect')`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_question" ADD "fieldType" "public"."user_question_fieldtype_enum" NOT NULL DEFAULT 'text'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_question" DROP COLUMN "fieldType"`,
    );
    await queryRunner.query(
      `DROP TYPE "public"."user_question_fieldtype_enum"`,
    );
  }
}
