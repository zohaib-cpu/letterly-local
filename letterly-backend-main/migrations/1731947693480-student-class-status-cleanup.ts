import { MigrationInterface, QueryRunner } from "typeorm";

export class StudentClassStatusCleanup1731947693480 implements MigrationInterface {
    name = 'StudentClassStatusCleanup1731947693480'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "student_class_status" DROP CONSTRAINT "FK_d6b15f76a08e962ef476fa599a5"`);
        await queryRunner.query(`ALTER TABLE "student_class_status" DROP CONSTRAINT "FK_4b3dd3b9e68c21a2ebb707bb74d"`);
        await queryRunner.query(`ALTER TABLE "student_class_status" DROP CONSTRAINT "FK_31b95445dfe10b4f6daf4affa3e"`);
        await queryRunner.query(`DROP INDEX "public"."org_user_created_at_UNIQUE"`);
        await queryRunner.query(`ALTER TABLE "student_class_status" DROP COLUMN "classTopicId"`);
        await queryRunner.query(`ALTER TABLE "student_class_status" DROP COLUMN "studentClassStatusTypeId"`);
        await queryRunner.query(`ALTER TABLE "student_class_status" DROP COLUMN "assignmentProgressId"`);
        await queryRunner.query(`ALTER TABLE "student_class_status" ADD "studentProgressId" bigint`);
        await queryRunner.query(`ALTER TABLE "student_class_status" ADD CONSTRAINT "FK_49abfe3ff2cb3847157ee0ba9b4" FOREIGN KEY ("studentProgressId") REFERENCES "student_progress"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`DROP TABLE IF EXISTS "student_class_status_type"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "assignment_progress"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "student_class_status" DROP CONSTRAINT "FK_49abfe3ff2cb3847157ee0ba9b4"`);
        await queryRunner.query(`ALTER TABLE "student_class_status" DROP COLUMN "studentProgressId"`);
        await queryRunner.query(`ALTER TABLE "student_class_status" ADD "assignmentProgressId" bigint`);
        await queryRunner.query(`ALTER TABLE "student_class_status" ADD "studentClassStatusTypeId" bigint`);
        await queryRunner.query(`ALTER TABLE "student_class_status" ADD "classTopicId" bigint`);
        await queryRunner.query(`CREATE UNIQUE INDEX "org_user_created_at_UNIQUE" ON "statistic_trend" ("createdAt", "organizationId", "userId") `);
        await queryRunner.query(`ALTER TABLE "student_class_status" ADD CONSTRAINT "FK_31b95445dfe10b4f6daf4affa3e" FOREIGN KEY ("assignmentProgressId") REFERENCES "assignment_progress"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "student_class_status" ADD CONSTRAINT "FK_4b3dd3b9e68c21a2ebb707bb74d" FOREIGN KEY ("studentClassStatusTypeId") REFERENCES "student_class_status_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "student_class_status" ADD CONSTRAINT "FK_d6b15f76a08e962ef476fa599a5" FOREIGN KEY ("classTopicId") REFERENCES "class_topic"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
