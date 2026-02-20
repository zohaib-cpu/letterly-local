import { MigrationInterface, QueryRunner } from "typeorm";

export class SubmissionWeekFix1726305754768 implements MigrationInterface {
    name = 'SubmissionWeekFix1726305754768'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "submission" DROP COLUMN "submissionWeek"`);
        await queryRunner.query(`DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "database" = $3 AND "schema" = $4 AND "table" = $5`, ["GENERATED_COLUMN","submissionWeek","letterly-local","public","submission"]);
        await queryRunner.query(`ALTER TABLE "submission" ADD "submissionWeek" integer GENERATED ALWAYS AS (CASE WHEN "submissionAt" IS NOT NULL THEN EXTRACT(WEEK FROM "submissionAt" AT TIME ZONE 'UTC') ELSE NULL END) STORED`);
        await queryRunner.query(`INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES ($1, $2, $3, $4, $5, $6)`, ["letterly-local","public","submission","GENERATED_COLUMN","submissionWeek","CASE WHEN \"submissionAt\" IS NOT NULL THEN EXTRACT(WEEK FROM \"submissionAt\" AT TIME ZONE 'UTC') ELSE NULL END"]);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "database" = $3 AND "schema" = $4 AND "table" = $5`, ["GENERATED_COLUMN","submissionWeek","letterly-local","public","submission"]);
        await queryRunner.query(`ALTER TABLE "submission" DROP COLUMN "submissionWeek"`);
        await queryRunner.query(`INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES ($1, $2, $3, $4, $5, $6)`, ["letterly-local","public","submission","GENERATED_COLUMN","submissionWeek","CASE WHEN \"submissionAt\" IS NOT NULL THEN EXTRACT(YEAR FROM \"submissionAt\" AT TIME ZONE 'UTC') ELSE NULL END"]);
        await queryRunner.query(`ALTER TABLE "submission" ADD "submissionWeek" integer GENERATED ALWAYS AS (CASE WHEN "submissionAt" IS NOT NULL THEN EXTRACT(YEAR FROM "submissionAt" AT TIME ZONE 'UTC') ELSE NULL END) STORED`);
    }

}
