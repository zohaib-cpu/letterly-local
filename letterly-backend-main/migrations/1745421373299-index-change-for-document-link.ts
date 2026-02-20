import { MigrationInterface, QueryRunner } from "typeorm";

export class IndexChangeForDocumentLink1745421373299 implements MigrationInterface {
    name = 'IndexChangeForDocumentLink1745421373299'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."doc_doc_link_id_type_UNIQUE"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "doc_doc_link_id_type_UNIQUE" ON "document_link" ("documentId", "documentLinkIdTypeId", "ownerId") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."doc_doc_link_id_type_UNIQUE"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "doc_doc_link_id_type_UNIQUE" ON "document_link" ("documentId", "documentLinkIdTypeId") `);
    }

}
