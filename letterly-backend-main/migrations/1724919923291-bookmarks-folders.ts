import { MigrationInterface, QueryRunner } from 'typeorm';

export class BookmarksFolders1724919923291 implements MigrationInterface {
  name = 'BookmarksFolders1724919923291';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_255437809eb0655eb628ec2f96"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_f0d8f1f473929a6d81069eeec2" ON "bookmark_folder" ("userId", "bookmarkFolderName", "parentId") `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_f0d8f1f473929a6d81069eeec2"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_255437809eb0655eb628ec2f96" ON "bookmark_folder" ("bookmarkFolderName", "userId") `,
    );
  }
}
