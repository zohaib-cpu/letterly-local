import { MigrationInterface, QueryRunner } from 'typeorm';

export class DescriptionFieldForClasses1725967522404
  implements MigrationInterface
{
  name = 'DescriptionFieldForClasses1725967522404';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "class" ADD "description" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "class" DROP COLUMN "description"`);
  }
}
