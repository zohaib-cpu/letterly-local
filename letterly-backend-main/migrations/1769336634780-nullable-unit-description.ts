import { MigrationInterface, QueryRunner } from 'typeorm';

export class NullableUnitDescription1769336634780
  implements MigrationInterface
{
  name = 'NullableUnitDescription1769336634780';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "class_topic" ALTER COLUMN "description" DROP NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "class_topic" ALTER COLUMN "description" SET NOT NULL`,
    );
  }
}
