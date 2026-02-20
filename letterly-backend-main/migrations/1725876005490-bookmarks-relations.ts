import { MigrationInterface, QueryRunner } from 'typeorm';

export class BookmarksRelations1725876005490 implements MigrationInterface {
  name = 'BookmarksRelations1725876005490';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "bookmark" DROP CONSTRAINT "FK_6cec428f7dea13127ecb1d4dedc"`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookmark" ADD CONSTRAINT "FK_6cec428f7dea13127ecb1d4dedc" FOREIGN KEY ("bookmarkFolderId") REFERENCES "bookmark"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "bookmark" DROP CONSTRAINT "FK_6cec428f7dea13127ecb1d4dedc"`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookmark" ADD CONSTRAINT "FK_6cec428f7dea13127ecb1d4dedc" FOREIGN KEY ("bookmarkFolderId") REFERENCES "bookmark_folder"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
