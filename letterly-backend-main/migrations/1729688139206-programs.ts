import { MigrationInterface, QueryRunner } from 'typeorm';

export class Programs1729688139206 implements MigrationInterface {
  name = 'Programs1729688139206';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "program" ("id" BIGSERIAL NOT NULL, "programName" character varying NOT NULL, "costUSD" double precision NOT NULL, "subscription" boolean NOT NULL, "subscriptionFrom" TIMESTAMP WITH TIME ZONE NOT NULL, "subscriptionTo" TIMESTAMP WITH TIME ZONE NOT NULL, "order" SERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "languageId" bigint, CONSTRAINT "PK_3bade5945afbafefdd26a3a29fb" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_lang_program_name_UNIQUE" ON "program" ("organizationId", "languageId", "programName") `,
    );
    await queryRunner.query(
      `CREATE TABLE "class_course" ("id" BIGSERIAL NOT NULL, "organizationId" bigint, "courseId" bigint, "classId" bigint, CONSTRAINT "REL_ffa4b8dc5770393de6ee2ee11e" UNIQUE ("organizationId"), CONSTRAINT "PK_57476b73061271c061ae6dd16ea" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_course_class_UNIQUE" ON "class_course" ("organizationId", "courseId", "classId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "user_payment" ADD "detailedFields" jsonb`,
    );
    await queryRunner.query(`ALTER TABLE "course" ADD "programId" bigint`);
    await queryRunner.query(
      `ALTER TABLE "program" ADD CONSTRAINT "FK_4d0458b7c554949ceeccea42d28" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "program" ADD CONSTRAINT "FK_1c43d43e0de824a537a9a132a9c" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "course" ADD CONSTRAINT "FK_ce95fbbdce48fed7737b87f44bd" FOREIGN KEY ("programId") REFERENCES "program"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_course" ADD CONSTRAINT "FK_ffa4b8dc5770393de6ee2ee11e2" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_course" ADD CONSTRAINT "FK_86a8d62a9395cc415cc610ea8c0" FOREIGN KEY ("courseId") REFERENCES "course"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_course" ADD CONSTRAINT "FK_89d84b8919f99324d5108a9b2ef" FOREIGN KEY ("classId") REFERENCES "class"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "class_course" DROP CONSTRAINT "FK_89d84b8919f99324d5108a9b2ef"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_course" DROP CONSTRAINT "FK_86a8d62a9395cc415cc610ea8c0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_course" DROP CONSTRAINT "FK_ffa4b8dc5770393de6ee2ee11e2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "course" DROP CONSTRAINT "FK_ce95fbbdce48fed7737b87f44bd"`,
    );
    await queryRunner.query(
      `ALTER TABLE "program" DROP CONSTRAINT "FK_1c43d43e0de824a537a9a132a9c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "program" DROP CONSTRAINT "FK_4d0458b7c554949ceeccea42d28"`,
    );
    await queryRunner.query(`ALTER TABLE "course" DROP COLUMN "programId"`);
    await queryRunner.query(
      `ALTER TABLE "user_payment" DROP COLUMN "detailedFields"`,
    );
    await queryRunner.query(`DROP INDEX "public"."org_course_class_UNIQUE"`);
    await queryRunner.query(`DROP TABLE "class_course"`);
    await queryRunner.query(
      `DROP INDEX "public"."org_lang_program_name_UNIQUE"`,
    );
    await queryRunner.query(`DROP TABLE "program"`);
  }
}
