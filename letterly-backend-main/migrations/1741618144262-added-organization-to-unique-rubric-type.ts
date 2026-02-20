import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedOrganizationToUniqueRubricType1741618144262 implements MigrationInterface {
    name = 'AddedOrganizationToUniqueRubricType1741618144262'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."lang_rubric_type_rubric_name_UNIQUE"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "lang_rubric_type_rubric_name_organization_UNIQUE" ON "rubric_type" ("languageId", "rubricType", "rubricNameId", "organizationId") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."lang_rubric_type_rubric_name_organization_UNIQUE"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "lang_rubric_type_rubric_name_UNIQUE" ON "rubric_type" ("rubricType", "languageId", "rubricNameId") `);
    }

}
