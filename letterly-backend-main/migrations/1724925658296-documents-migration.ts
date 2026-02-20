import { MigrationInterface, QueryRunner } from 'typeorm';

export class DocumentMigration1724925658296 implements MigrationInterface {
  name = 'DocumentMigration1724925658296';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_4601090810d5c874c2a789f103"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_id_type" RENAME COLUMN "documentLinkIdTypeId" TO "documentLinkIdTypeName"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_id_type" RENAME CONSTRAINT "UQ_15bf2cf99cc92debdd4e1705a0f" TO "UQ_278b2e90c12f3d12909771d44ce"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_f76ae8ad0e1fc68b852e2f3747" ON "document_link_id_type" ("languageId", "documentLinkIdTypeName") `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_f76ae8ad0e1fc68b852e2f3747"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_id_type" RENAME CONSTRAINT "UQ_278b2e90c12f3d12909771d44ce" TO "UQ_15bf2cf99cc92debdd4e1705a0f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_id_type" RENAME COLUMN "documentLinkIdTypeName" TO "documentLinkIdTypeId"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_4601090810d5c874c2a789f103" ON "document_link_id_type" ("documentLinkIdTypeId", "languageId") `,
    );
  }
}
