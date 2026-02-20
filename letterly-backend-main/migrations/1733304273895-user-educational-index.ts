import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserEducationalIndex1733304273895 implements MigrationInterface {
  name = 'UserEducationalIndex1733304273895';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_educational_background" DROP CONSTRAINT "FK_b48f089026b4364b2423d3dbee0"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."user_educational_school_UNIQUE"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_educational_background" DROP CONSTRAINT "REL_b48f089026b4364b2423d3dbee"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "user_educational_school_UNIQUE" ON "user_educational_background" ("userId", "educationalSchool") `,
    );
    await queryRunner.query(
      `ALTER TABLE "user_educational_background" ADD CONSTRAINT "FK_b48f089026b4364b2423d3dbee0" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_educational_background" DROP CONSTRAINT "FK_b48f089026b4364b2423d3dbee0"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."user_educational_school_UNIQUE"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_educational_background" ADD CONSTRAINT "REL_b48f089026b4364b2423d3dbee" UNIQUE ("userId")`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "user_educational_school_UNIQUE" ON "user_educational_background" ("educationalSchool", "userId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "user_educational_background" ADD CONSTRAINT "FK_b48f089026b4364b2423d3dbee0" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
