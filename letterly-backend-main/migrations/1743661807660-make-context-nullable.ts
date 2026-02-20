import { MigrationInterface, QueryRunner } from 'typeorm';

export class MakeContextNullable1743661807660 implements MigrationInterface {
  name = 'MakeContextNullable1743661807660';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_role" ALTER COLUMN "contextId" DROP NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_role" ALTER COLUMN "contextId" SET NOT NULL`,
    );
  }
}
