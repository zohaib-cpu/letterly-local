import { MigrationInterface, QueryRunner } from 'typeorm';

export class NullableAssignmentDescription1769009965614
  implements MigrationInterface
{
  name = 'NullableAssignmentDescription1769009965614';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "assignment" ALTER COLUMN "assignmentDescription" DROP NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "assignment" ALTER COLUMN "assignmentDescription" SET NOT NULL`,
    );
  }
}
