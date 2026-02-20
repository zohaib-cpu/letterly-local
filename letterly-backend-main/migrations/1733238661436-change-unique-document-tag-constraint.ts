import { MigrationInterface, QueryRunner } from 'typeorm';

export class ChangeUniqueDocumentTagConstraint1733238661436
  implements MigrationInterface
{
  name = 'ChangeUniqueDocumentTagConstraint1733238661436';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "public"."doc_tag_type_UNIQUE"`);
    await queryRunner.query(
      `CREATE UNIQUE INDEX "doc_tag_type_owner_UNIQUE" ON "document_tag" ("documentTagTypeId", "ownerId") `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "public"."doc_tag_type_owner_UNIQUE"`);
    await queryRunner.query(
      `CREATE UNIQUE INDEX "doc_tag_type_UNIQUE" ON "document_tag" ("documentTagTypeId") `,
    );
  }
}
