import { MigrationInterface, QueryRunner } from 'typeorm';

export class DocumentLinks1727190814201 implements MigrationInterface {
  name = 'DocumentLinks1727190814201';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "document_link_status" DROP CONSTRAINT "FK_31b9249ab5a6ebe611fd72ab903"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."doc_doc_link_status_type_UNIQUE"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" RENAME COLUMN "documentId" TO "documentLinkId"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "doc_doc_link_status_type_UNIQUE" ON "document_link_status" ("documentLinkId", "documentLinkStatusTypeId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" ADD CONSTRAINT "FK_56dfa5f76e894e0aadcfd12e7e7" FOREIGN KEY ("documentLinkId") REFERENCES "document_link"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "document_link_status" DROP CONSTRAINT "FK_56dfa5f76e894e0aadcfd12e7e7"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."doc_doc_link_status_type_UNIQUE"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" RENAME COLUMN "documentLinkId" TO "documentId"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "doc_doc_link_status_type_UNIQUE" ON "document_link_status" ("documentId", "documentLinkStatusTypeId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" ADD CONSTRAINT "FK_31b9249ab5a6ebe611fd72ab903" FOREIGN KEY ("documentId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
