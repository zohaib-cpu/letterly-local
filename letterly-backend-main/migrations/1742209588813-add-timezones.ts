import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddTimezones1742209588813 implements MigrationInterface {
  name = 'AddTimezones1742209588813';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "timezone" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "daylightSavingsTime" boolean NOT NULL, "timeZoneName" character varying(255) NOT NULL, "active" boolean NOT NULL DEFAULT false, "defaultTZ" boolean NOT NULL DEFAULT false, CONSTRAINT "PK_2706edc3223dd1d219f9f6a11b1" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "timezone_name_UNIQUE" ON "timezone" ("timeZoneName") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "timezone_code_UNIQUE" ON "timezone" ("code") `,
    );

    // Insert common timezones based on ISO 8601
    // Format: code, daylightSavingsTime, timeZoneName, active, defaultTZ
    const timezones = [
      ['UTC-05:00', true, 'Eastern Standard Time', true, true],
      ['UTC-06:00', true, 'Central Standard Time', true, true],
      ['UTC-07:00', true, 'Mountain Standard Time', true, true],
      ['UTC-08:00', true, 'Pacific Standard Time', true, true],
      ['UTC-09:00', true, 'Alaska Standard Time', true, true],
      ['UTC-10:00', false, 'Hawaii Standard Time', true, false],
      ['UTC+00:00', true, 'Greenwich Mean Time', true, true],
      ['UTC+01:00', true, 'Central European Time', true, true],
      ['UTC+02:00', true, 'Eastern European Time', true, false],
      ['UTC+05:30', false, 'India Standard Time', true, false],
      ['UTC+09:00', false, 'Japan Standard Time', true, true],
      ['UTC+10:00', true, 'Australian Eastern Standard Time', true, true],
    ];

    for (const [
      code,
      daylightSavingsTime,
      timeZoneName,
      active,
      defaultTZ,
    ] of timezones) {
      await queryRunner.query(
        `INSERT INTO "timezone" ("code", "daylightSavingsTime", "timeZoneName", "active", "defaultTZ") 
         VALUES ($1, $2, $3, $4, $5)`,
        [code, daylightSavingsTime, timeZoneName, active, defaultTZ],
      );
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "public"."timezone_code_UNIQUE"`);
    await queryRunner.query(`DROP INDEX "public"."timezone_name_UNIQUE"`);
    await queryRunner.query(`DROP TABLE "timezone"`);
  }
}
