import { MigrationInterface, QueryRunner } from 'typeorm';

export class DocumentsVideo1729237131870 implements MigrationInterface {
  name = 'DocumentsVideo1729237131870';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "document_video" ("id" BIGSERIAL NOT NULL, "signingKeyId" character varying(255) NOT NULL, "signingKeySecret" character varying(255) NOT NULL, "organizationId" bigint, CONSTRAINT "REL_cb3320722f91e8a115743b491c" UNIQUE ("organizationId"), CONSTRAINT "PK_6e761debbe628487e7ae1c4fe29" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_signing_key_id_UNIQUE" ON "document_video" ("organizationId", "signingKeyId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "FK_c0696786df6ee1c6e7f8d40fec7" FOREIGN KEY ("coachId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_video" ADD CONSTRAINT "FK_cb3320722f91e8a115743b491c9" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "document_video" DROP CONSTRAINT "FK_cb3320722f91e8a115743b491c9"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "FK_c0696786df6ee1c6e7f8d40fec7"`,
    );
    await queryRunner.query(`DROP INDEX "public"."org_signing_key_id_UNIQUE"`);
    await queryRunner.query(`DROP TABLE "document_video"`);
  }
}
