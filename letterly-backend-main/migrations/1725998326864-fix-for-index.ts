import { MigrationInterface, QueryRunner } from 'typeorm';

export class FixForIndex1725998326864 implements MigrationInterface {
  name = 'FixForIndex1725998326864';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_01a0d879059a483b4de4c9a136"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "user_link_UNIQUE" ON "user_link" ("fromId", "toId", "userLinkTypeId") `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "public"."user_link_UNIQUE"`);
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_01a0d879059a483b4de4c9a136" ON "user_link" ("fromId", "toId", "userLinkTypeId") `,
    );
  }
}
