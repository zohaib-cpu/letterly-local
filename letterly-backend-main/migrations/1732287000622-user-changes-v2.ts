import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserChangesV21732287000622 implements MigrationInterface {
  name = 'UserChangesV21732287000622';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_2435ebc0be27a3e9f42ed24dc9d"`,
    );
    await queryRunner.query(`ALTER TABLE "user" ADD "userLinkStatusId" bigint`);
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_e8267c624f1d8361fd13b98e4f5" FOREIGN KEY ("userLinkStatusId") REFERENCES "user_link_status"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );

    // Set all users to active
    await queryRunner.query(
      `UPDATE "user" SET "userLinkStatusId" = 1 WHERE "userLinkStatusId" IS NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_e8267c624f1d8361fd13b98e4f5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP COLUMN "userLinkStatusId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_2435ebc0be27a3e9f42ed24dc9d" FOREIGN KEY ("userLinkStatusTypeId") REFERENCES "user_link_status"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
