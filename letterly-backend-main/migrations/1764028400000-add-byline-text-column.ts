import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddBylineTextColumn1764028400000 implements MigrationInterface {
  name = 'AddBylineTextColumn1764028400000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Add bylineText column (TEXT, nullable) to class table
    // This column stores custom text to display in banner byline area for bootcamp classes
    await queryRunner.query(
      `ALTER TABLE "class" ADD "bylineText" TEXT`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop bylineText column
    await queryRunner.query(`ALTER TABLE "class" DROP COLUMN "bylineText"`);
  }
}

