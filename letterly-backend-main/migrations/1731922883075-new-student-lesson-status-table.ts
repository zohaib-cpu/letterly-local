import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class NewStudentLessonStatusTable1731922883075
  implements MigrationInterface
{
    name = 'NewStudentLessonStatusTable1731922883075'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "student_progress" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "progress" character varying NOT NULL, "order" SERIAL NOT NULL, "organizationId" bigint, "languageId" bigint, CONSTRAINT "PK_e7df7ebbbab37cc250594423a38" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "org_lang_student_progress_UNIQUE" ON "student_progress" ("organizationId", "languageId", "progress") `);
        await queryRunner.query(`CREATE TABLE "student_lesson_status" ("id" BIGSERIAL NOT NULL, "lessonClosed" boolean NOT NULL DEFAULT false, "averageGrade" integer NOT NULL DEFAULT '0', "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "userId" bigint, "classTopicId" bigint, "studentProgressId" bigint, CONSTRAINT "PK_11c64c4cb3c1714e6e2d4a51a08" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "student_progress" ADD CONSTRAINT "FK_c22028701ca864fc426b9592c87" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "student_progress" ADD CONSTRAINT "FK_8567322cac6276859ed0c152e74" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "student_lesson_status" ADD CONSTRAINT "FK_a1c2d9be6d33f2e27cc3c6dbcb1" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "student_lesson_status" ADD CONSTRAINT "FK_5c0ef51628007dc0317c42997e2" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "student_lesson_status" ADD CONSTRAINT "FK_c06f94b4abfa5deeaa27d51b2ba" FOREIGN KEY ("classTopicId") REFERENCES "class_topic"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "student_lesson_status" ADD CONSTRAINT "FK_a4c0775580bb3aaa62946b8e2c8" FOREIGN KEY ("studentProgressId") REFERENCES "student_progress"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);

        await queryRunner.query(`
            INSERT INTO "${DB_TABLES.STUDENT_PROGRESS}" ("id", "code", "progress", "organizationId", "languageId")
            VALUES 
            (1, 'NOT_STARTED', 'Not Started', 1, 1),
            (2, 'IN_PROGRESS', 'In Progress', 1, 1),
            (3, 'ALMOST_DUE', 'Almost Due', 1, 1),
            (4, 'OVERDUE', 'Overdue', 1, 1),
            (5, 'COMPLETED', 'Completed', 1, 1)
            ON CONFLICT ("id") DO UPDATE
            SET "code" = EXCLUDED."code", "progress" = EXCLUDED."progress", "organizationId" = EXCLUDED."organizationId", "languageId" = EXCLUDED."languageId"
          `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {}
}
