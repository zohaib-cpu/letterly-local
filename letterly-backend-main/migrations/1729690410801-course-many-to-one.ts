import { MigrationInterface, QueryRunner } from 'typeorm';

export class CourseManyToOne1729690410801 implements MigrationInterface {
  name = 'CourseManyToOne1729690410801';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "course" DROP CONSTRAINT "FK_185bdae02bd62d9d4da3273c3b9"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."org_lang_course_name_UNIQUE"`,
    );
    await queryRunner.query(
      `ALTER TABLE "course" DROP CONSTRAINT "REL_185bdae02bd62d9d4da3273c3b"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_lang_course_name_UNIQUE" ON "course" ("organizationId", "languageId", "courseName") `,
    );
    await queryRunner.query(
      `ALTER TABLE "course" ADD CONSTRAINT "FK_185bdae02bd62d9d4da3273c3b9" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_course" DROP CONSTRAINT "FK_63b2ec4f34c89d4b1219f85a806"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_course" DROP CONSTRAINT "REL_63b2ec4f34c89d4b1219f85a80"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_course" ADD CONSTRAINT "FK_63b2ec4f34c89d4b1219f85a806" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_course" DROP CONSTRAINT "FK_ffa4b8dc5770393de6ee2ee11e2"`,
    );
    await queryRunner.query(`DROP INDEX "public"."org_course_class_UNIQUE"`);
    await queryRunner.query(
      `ALTER TABLE "class_course" DROP CONSTRAINT "REL_ffa4b8dc5770393de6ee2ee11e"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_course_class_UNIQUE" ON "class_course" ("organizationId", "courseId", "classId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "class_course" ADD CONSTRAINT "FK_ffa4b8dc5770393de6ee2ee11e2" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "program" ALTER COLUMN "subscriptionFrom" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "program" ALTER COLUMN "subscriptionTo" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "course" ALTER COLUMN "subscriptionFrom" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "course" ALTER COLUMN "subscriptionTo" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "tutoring_subject" ALTER COLUMN "subscriptionFrom" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "tutoring_subject" ALTER COLUMN "subscriptionTo" DROP NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "course" DROP CONSTRAINT "FK_185bdae02bd62d9d4da3273c3b9"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."org_lang_course_name_UNIQUE"`,
    );
    await queryRunner.query(
      `ALTER TABLE "course" ADD CONSTRAINT "REL_185bdae02bd62d9d4da3273c3b" UNIQUE ("organizationId")`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_lang_course_name_UNIQUE" ON "course" ("courseName", "organizationId", "languageId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "course" ADD CONSTRAINT "FK_185bdae02bd62d9d4da3273c3b9" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_course" DROP CONSTRAINT "FK_63b2ec4f34c89d4b1219f85a806"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_course" ADD CONSTRAINT "REL_63b2ec4f34c89d4b1219f85a80" UNIQUE ("userId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_course" ADD CONSTRAINT "FK_63b2ec4f34c89d4b1219f85a806" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_course" DROP CONSTRAINT "FK_ffa4b8dc5770393de6ee2ee11e2"`,
    );
    await queryRunner.query(`DROP INDEX "public"."org_course_class_UNIQUE"`);
    await queryRunner.query(
      `ALTER TABLE "class_course" ADD CONSTRAINT "REL_ffa4b8dc5770393de6ee2ee11e" UNIQUE ("organizationId")`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_course_class_UNIQUE" ON "class_course" ("organizationId", "courseId", "classId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "class_course" ADD CONSTRAINT "FK_ffa4b8dc5770393de6ee2ee11e2" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "tutoring_subject" ALTER COLUMN "subscriptionTo" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "tutoring_subject" ALTER COLUMN "subscriptionFrom" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "course" ALTER COLUMN "subscriptionTo" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "course" ALTER COLUMN "subscriptionFrom" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "program" ALTER COLUMN "subscriptionTo" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "program" ALTER COLUMN "subscriptionFrom" SET NOT NULL`,
    );
  }
}
