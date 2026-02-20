import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserEducational1732092157441 implements MigrationInterface {
  name = 'UserEducational1732092157441';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_educational_background" ADD "graduationYear" integer NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_educational_background" ADD "ageResources" character varying NOT NULL`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."user_educational_school_UNIQUE"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_educational_background" DROP CONSTRAINT "UQ_286c3cc706debaf63e83b37ba22"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "user_educational_school_UNIQUE" ON "user_educational_background" ("userId", "educationalSchool") `,
    );

    await queryRunner.query(
      `ALTER TABLE "user_educational_background" ALTER COLUMN "ageResources" DROP NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_educational_background" ALTER COLUMN "ageResources" SET NOT NULL`,
    );

    await queryRunner.query(
      `DROP INDEX "public"."user_educational_school_UNIQUE"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_educational_background" ADD CONSTRAINT "UQ_286c3cc706debaf63e83b37ba22" UNIQUE ("educationalSchool")`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "user_educational_school_UNIQUE" ON "user_educational_background" ("educationalSchool", "userId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "user_educational_background" DROP COLUMN "ageResources"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_educational_background" DROP COLUMN "graduationYear"`,
    );
  }
}
