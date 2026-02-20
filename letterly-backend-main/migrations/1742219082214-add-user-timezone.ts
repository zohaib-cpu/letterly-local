import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUserTimezone1742219082214 implements MigrationInterface {
  name = 'AddUserTimezone1742219082214';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "user" ADD "timeZoneId" bigint`);
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_49e9ee9f05228a0014f27755e08" FOREIGN KEY ("timeZoneId") REFERENCES "timezone"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_49e9ee9f05228a0014f27755e08"`,
    );
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "timeZoneId"`);
  }
}
