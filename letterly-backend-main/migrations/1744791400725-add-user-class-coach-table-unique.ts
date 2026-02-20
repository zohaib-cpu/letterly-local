import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUserClassCoachTableUnique1744791400725
  implements MigrationInterface
{
  name = 'AddUserClassCoachTableUnique1744791400725';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE UNIQUE INDEX "user_class_coach_unique_idx" ON "user_class_coach" ("organizationId", "userId", "classId", "coachId") `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."user_class_coach_unique_idx"`,
    );
  }
}
