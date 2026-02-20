import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddEventRelatedRecordId1725609472771
  implements MigrationInterface
{
  name = 'AddEventRelatedRecordId1725609472771';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "event" ADD "relatedRecordId" bigint`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "event" DROP COLUMN "relatedRecordId"`,
    );
  }
}
