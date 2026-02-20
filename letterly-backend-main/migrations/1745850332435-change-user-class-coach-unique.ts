import { MigrationInterface, QueryRunner } from 'typeorm';

export class ChangeUserClassCoachUnique1745850332435
  implements MigrationInterface
{
  name = 'ChangeUserClassCoachUnique1745850332435';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."user_class_coach_unique_idx"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "user_class_coach_unique_idx" ON "user_class_coach" ("organizationId", "userId", "classId") `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."user_class_coach_unique_idx"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "user_class_coach_unique_idx" ON "user_class_coach" ("organizationId", "userId", "classId", "coachId") `,
    );
  }
}
