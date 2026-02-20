import { MigrationInterface, QueryRunner } from 'typeorm';

export class DocumentLinkWrongRelation1727116783944
  implements MigrationInterface
{
  name = 'DocumentLinkWrongRelation1727116783944';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "document_link" DROP CONSTRAINT "FK_a49bc78426ac7f2e266b20ab92d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link" DROP CONSTRAINT "FK_0f5aa7e1a56513390f800a57f9e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link" ALTER COLUMN "ownerId" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" DROP CONSTRAINT "FK_31b9249ab5a6ebe611fd72ab903"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" DROP CONSTRAINT "FK_9bca3b08bdcbb3d52a7e6ab6794"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" DROP CONSTRAINT "FK_1180857c40d13d1a2dc6a7a7d91"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."doc_doc_link_status_type_UNIQUE"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" DROP CONSTRAINT "REL_31b9249ab5a6ebe611fd72ab90"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" DROP CONSTRAINT "REL_9bca3b08bdcbb3d52a7e6ab679"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" DROP CONSTRAINT "REL_1180857c40d13d1a2dc6a7a7d9"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "doc_doc_link_status_type_UNIQUE" ON "document_link_status" ("documentId", "documentLinkStatusTypeId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link" ADD CONSTRAINT "FK_a49bc78426ac7f2e266b20ab92d" FOREIGN KEY ("documentLinkIdTypeId") REFERENCES "document_link_id_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" ADD CONSTRAINT "FK_31b9249ab5a6ebe611fd72ab903" FOREIGN KEY ("documentId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" ADD CONSTRAINT "FK_9bca3b08bdcbb3d52a7e6ab6794" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" ADD CONSTRAINT "FK_1180857c40d13d1a2dc6a7a7d91" FOREIGN KEY ("documentLinkStatusTypeId") REFERENCES "document_link_status_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "document_link_status" DROP CONSTRAINT "FK_1180857c40d13d1a2dc6a7a7d91"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" DROP CONSTRAINT "FK_9bca3b08bdcbb3d52a7e6ab6794"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" DROP CONSTRAINT "FK_31b9249ab5a6ebe611fd72ab903"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link" DROP CONSTRAINT "FK_a49bc78426ac7f2e266b20ab92d"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."doc_doc_link_status_type_UNIQUE"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" ADD CONSTRAINT "REL_1180857c40d13d1a2dc6a7a7d9" UNIQUE ("documentLinkStatusTypeId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" ADD CONSTRAINT "REL_9bca3b08bdcbb3d52a7e6ab679" UNIQUE ("userId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" ADD CONSTRAINT "REL_31b9249ab5a6ebe611fd72ab90" UNIQUE ("documentId")`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "doc_doc_link_status_type_UNIQUE" ON "document_link_status" ("documentId", "documentLinkStatusTypeId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" ADD CONSTRAINT "FK_1180857c40d13d1a2dc6a7a7d91" FOREIGN KEY ("documentLinkStatusTypeId") REFERENCES "document_link_status_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" ADD CONSTRAINT "FK_9bca3b08bdcbb3d52a7e6ab6794" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" ADD CONSTRAINT "FK_31b9249ab5a6ebe611fd72ab903" FOREIGN KEY ("documentId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link" ALTER COLUMN "ownerId" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link" ADD CONSTRAINT "FK_0f5aa7e1a56513390f800a57f9e" FOREIGN KEY ("ownerId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link" ADD CONSTRAINT "FK_a49bc78426ac7f2e266b20ab92d" FOREIGN KEY ("documentLinkIdTypeId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
