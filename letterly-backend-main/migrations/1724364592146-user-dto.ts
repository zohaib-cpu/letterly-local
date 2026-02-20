import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class UserDto1724364592146 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "${DB_TABLES.CLASS}" DROP COLUMN "deleted"`,
    );
    await queryRunner.query(
      `ALTER TABLE "${DB_TABLES.ATTRIBUTE}" DROP COLUMN "deleted"`,
    );
    await queryRunner.query(
      `ALTER TABLE "${DB_TABLES.CLASS_TOPIC}" DROP COLUMN "deleted"`,
    );
    await queryRunner.query(
      `ALTER TABLE "${DB_TABLES.USER}" DROP COLUMN "fullUserName"`,
    );
    await queryRunner.query(
      `DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "database" = $3 AND "schema" = $4 AND "table" = $5`,
      ['GENERATED_COLUMN', 'fullUserName', 'letterly-local', 'public', 'user'],
    );
    await queryRunner.query(`ALTER TABLE "${DB_TABLES.USER}" ADD "fullUserName" text GENERATED ALWAYS AS (
        COALESCE("firstName", '') || ' ' || 
        COALESCE(NULLIF("middleName", '') || ' ', '') || 
        COALESCE("lastName", '')
    ) STORED NOT NULL`);
    await queryRunner.query(
      `INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        'letterly-local',
        'public',
        DB_TABLES.USER,
        'GENERATED_COLUMN',
        'fullUserName',
        "\n        COALESCE(\"firstName\", '') || ' ' || \n        COALESCE(NULLIF(\"middleName\", '') || ' ', '') || \n        COALESCE(\"lastName\", '')\n    ",
      ],
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "database" = $3 AND "schema" = $4 AND "table" = $5`,
      ['GENERATED_COLUMN', 'fullUserName', 'letterly-local', 'public', 'user'],
    );
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "fullUserName"`);
    await queryRunner.query(
      `INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        'letterly-local',
        'public',
        DB_TABLES.USER,
        'GENERATED_COLUMN',
        'fullUserName',
        "\n      COALESCE(\"firstName\", '') || ' ' || \n      COALESCE(\"middleName\", '') || ' ' || \n      COALESCE(\"lastName\", '')\n    ",
      ],
    );
    await queryRunner.query(`ALTER TABLE "${DB_TABLES.USER}" ADD "fullUserName" text GENERATED ALWAYS AS (
      COALESCE("firstName", '') || ' ' || 
      COALESCE("middleName", '') || ' ' || 
      COALESCE("lastName", '')
    ) STORED NOT NULL`);
    await queryRunner.query(
      `ALTER TABLE "${DB_TABLES.CLASS_TOPIC}" ADD "deleted" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "${DB_TABLES.ATTRIBUTE}" ADD "deleted" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "${DB_TABLES.CLASS}" ADD "deleted" boolean NOT NULL DEFAULT false`,
    );
  }
}
