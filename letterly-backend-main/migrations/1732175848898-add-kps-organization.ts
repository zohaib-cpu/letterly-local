import { MigrationInterface, QueryRunner } from "typeorm";

export class AddKpsOrganization1732175848898 implements MigrationInterface {
    name = 'AddKpsOrganization1732175848898'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."lang_knowledge_point_classification_knowledge_point_name_UNIQUE"`);
        await queryRunner.query(`ALTER TABLE "knowledge_point" ADD "organizationId" bigint`);
        await queryRunner.query(`CREATE UNIQUE INDEX "lang_knowledge_point_classification_knowledge_point_name_UNIQUE" ON "knowledge_point" ("organizationId", "languageId", "knowledgePointClassificationId", "knowledgePointName") `);
        await queryRunner.query(`ALTER TABLE "knowledge_point" ADD CONSTRAINT "FK_255983100b6252c4ce3de48ec04" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "knowledge_point" DROP CONSTRAINT "FK_255983100b6252c4ce3de48ec04"`);
        await queryRunner.query(`DROP INDEX "public"."lang_knowledge_point_classification_knowledge_point_name_UNIQUE"`);
        await queryRunner.query(`ALTER TABLE "knowledge_point" DROP COLUMN "organizationId"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "lang_knowledge_point_classification_knowledge_point_name_UNIQUE" ON "knowledge_point" ("knowledgePointName", "languageId", "knowledgePointClassificationId") `);
    }

}
