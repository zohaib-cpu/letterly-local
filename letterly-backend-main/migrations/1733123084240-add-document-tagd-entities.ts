import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDocumentTagdEntities1733123084240
  implements MigrationInterface
{
  name = 'AddDocumentTagdEntities1733123084240';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "document_tag_type_scope" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "documentTagTypeScope" character varying NOT NULL, CONSTRAINT "UQ_b96ad67d0ad6dad5660892fc361" UNIQUE ("documentTagTypeScope"), CONSTRAINT "PK_e5b13d63a8d3fea9a1a906d14cd" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "doc_tag_type_scope_UNIQUE" ON "document_tag_type_scope" ("documentTagTypeScope") `,
    );
    await queryRunner.query(
      `CREATE TABLE "document_tag_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "documentTagName" character varying NOT NULL, "arrayValue" boolean NOT NULL DEFAULT false, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "languageId" bigint, "documentTagTypeScopeId" bigint, "attributeDataTypeId" bigint, CONSTRAINT "UQ_7751e49a8a6abc7235d8b32fe78" UNIQUE ("documentTagName"), CONSTRAINT "PK_96cea13f353f98d654602d4e37b" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_doc_tag_type_name_UNIQUE" ON "document_tag_type" ("languageId", "documentTagName") `,
    );
    await queryRunner.query(
      `CREATE TABLE "document_tag_value" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "documentTagValue" character varying(255) NOT NULL, "order" SERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "languageId" bigint, "documentTagTypeId" bigint, CONSTRAINT "PK_4eda4e290872535e3c2ee7784c8" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_order_tag_name_UNIQUE" ON "document_tag_value" ("languageId", "order", "documentTagTypeId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "document_tag_summary" ("id" BIGSERIAL NOT NULL, "year" integer NOT NULL, "month" integer NOT NULL, "count" integer NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "documentTagTypeId" bigint, CONSTRAINT "PK_fada291f09e72247a73b17351c1" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_doc_tag_type_UNIQUE" ON "document_tag_summary" ("organizationId", "documentTagTypeId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "document_share_target" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "targetName" character varying(255) NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "languageId" bigint, CONSTRAINT "PK_e3572bae95e5ccda5d4a153b77f" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_lang_doc_share_target_UNIQUE" ON "document_share_target" ("organizationId", "languageId", "targetName") `,
    );
    await queryRunner.query(
      `CREATE TABLE "document_tag" ("id" BIGSERIAL NOT NULL, "ownerId" bigint NOT NULL, "metaDataValue" character varying(255), "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "documentTagTypeId" bigint, "documentLinkIdTypeId" bigint, "userId" bigint, CONSTRAINT "PK_0bf6620edea18040675a2700804" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "doc_tag_type_UNIQUE" ON "document_tag" ("documentTagTypeId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "document_like_summary" ("id" BIGSERIAL NOT NULL, "year" integer NOT NULL, "month" integer NOT NULL, "count" integer NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "documentId" bigint, CONSTRAINT "PK_26f4024fba87bff9ea221195c55" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_doc_year_month_UNIQUE" ON "document_like_summary" ("organizationId", "documentId", "year", "month") `,
    );
    await queryRunner.query(
      `CREATE TABLE "document_comment_summary" ("id" BIGSERIAL NOT NULL, "year" integer NOT NULL, "month" integer NOT NULL, "comment" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "documentId" bigint, CONSTRAINT "PK_65b15d60e4bcc86bc7cfb8612f4" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_doc_year_month_creation_comment_UNIQUE" ON "document_comment_summary" ("organizationId", "documentId", "year", "month", "createdAt", "comment") `,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_type" ADD CONSTRAINT "FK_c30eb1965387784815bdcb1f3a1" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_type" ADD CONSTRAINT "FK_6f5378e5852c9cdcd8412593c46" FOREIGN KEY ("documentTagTypeScopeId") REFERENCES "document_tag_type_scope"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_type" ADD CONSTRAINT "FK_6f95b4bd9f80556e75a73aa2b54" FOREIGN KEY ("attributeDataTypeId") REFERENCES "attribute_data_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_value" ADD CONSTRAINT "FK_8868eed5ede63de9cb294a1b45c" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_value" ADD CONSTRAINT "FK_ec3e0e389850fae241ae0ef872e" FOREIGN KEY ("documentTagTypeId") REFERENCES "document_tag_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_summary" ADD CONSTRAINT "FK_8726e9c972fa933a1dae04bd86e" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_summary" ADD CONSTRAINT "FK_74adcdde8d0054e65adb07fb81a" FOREIGN KEY ("documentTagTypeId") REFERENCES "document_tag_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_share_target" ADD CONSTRAINT "FK_53797b76c435cc931d445800685" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_share_target" ADD CONSTRAINT "FK_ec14065fb6cdeadc4b9a857121c" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag" ADD CONSTRAINT "FK_7ef5f8d0615165b0701292c4e27" FOREIGN KEY ("documentTagTypeId") REFERENCES "document_tag_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag" ADD CONSTRAINT "FK_5f52025a1041262b7f13b37ff3f" FOREIGN KEY ("documentLinkIdTypeId") REFERENCES "document_link_id_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag" ADD CONSTRAINT "FK_b8ede313fcfb43299ee54ea002d" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_like_summary" ADD CONSTRAINT "FK_2432a5877a1d3f28d2add3121f8" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_like_summary" ADD CONSTRAINT "FK_23852875f6f094757c69936f399" FOREIGN KEY ("documentId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_comment_summary" ADD CONSTRAINT "FK_da0e72e11b4153be757053993ff" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_comment_summary" ADD CONSTRAINT "FK_1178235df031cec6f367d8ab1ec" FOREIGN KEY ("documentId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "document_comment_summary" DROP CONSTRAINT "FK_1178235df031cec6f367d8ab1ec"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_comment_summary" DROP CONSTRAINT "FK_da0e72e11b4153be757053993ff"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_like_summary" DROP CONSTRAINT "FK_23852875f6f094757c69936f399"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_like_summary" DROP CONSTRAINT "FK_2432a5877a1d3f28d2add3121f8"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag" DROP CONSTRAINT "FK_b8ede313fcfb43299ee54ea002d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag" DROP CONSTRAINT "FK_5f52025a1041262b7f13b37ff3f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag" DROP CONSTRAINT "FK_7ef5f8d0615165b0701292c4e27"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_share_target" DROP CONSTRAINT "FK_ec14065fb6cdeadc4b9a857121c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_share_target" DROP CONSTRAINT "FK_53797b76c435cc931d445800685"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_summary" DROP CONSTRAINT "FK_74adcdde8d0054e65adb07fb81a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_summary" DROP CONSTRAINT "FK_8726e9c972fa933a1dae04bd86e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_value" DROP CONSTRAINT "FK_ec3e0e389850fae241ae0ef872e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_value" DROP CONSTRAINT "FK_8868eed5ede63de9cb294a1b45c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_type" DROP CONSTRAINT "FK_6f95b4bd9f80556e75a73aa2b54"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_type" DROP CONSTRAINT "FK_6f5378e5852c9cdcd8412593c46"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_type" DROP CONSTRAINT "FK_c30eb1965387784815bdcb1f3a1"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."org_doc_year_month_creation_comment_UNIQUE"`,
    );
    await queryRunner.query(`DROP TABLE "document_comment_summary"`);
    await queryRunner.query(`DROP INDEX "public"."org_doc_year_month_UNIQUE"`);
    await queryRunner.query(`DROP TABLE "document_like_summary"`);
    await queryRunner.query(`DROP INDEX "public"."doc_tag_type_UNIQUE"`);
    await queryRunner.query(`DROP TABLE "document_tag"`);
    await queryRunner.query(
      `DROP INDEX "public"."org_lang_doc_share_target_UNIQUE"`,
    );
    await queryRunner.query(`DROP TABLE "document_share_target"`);
    await queryRunner.query(`DROP INDEX "public"."org_doc_tag_type_UNIQUE"`);
    await queryRunner.query(`DROP TABLE "document_tag_summary"`);
    await queryRunner.query(`DROP INDEX "public"."lang_order_tag_name_UNIQUE"`);
    await queryRunner.query(`DROP TABLE "document_tag_value"`);
    await queryRunner.query(
      `DROP INDEX "public"."lang_doc_tag_type_name_UNIQUE"`,
    );
    await queryRunner.query(`DROP TABLE "document_tag_type"`);
    await queryRunner.query(`DROP INDEX "public"."doc_tag_type_scope_UNIQUE"`);
    await queryRunner.query(`DROP TABLE "document_tag_type_scope"`);
  }
}
