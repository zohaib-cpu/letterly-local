import { MigrationInterface, QueryRunner } from 'typeorm';
import { REGISTRATION_TYPE } from '../src/user/constants/registration-type.entity';
import { DB_TABLES } from '../src/config/db-tables';

export class Onboarding1731491728444 implements MigrationInterface {
  name = 'Onboarding1731491728444';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "user_question" ("id" BIGSERIAL NOT NULL, "question" character varying NOT NULL, "order" SERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "languageId" bigint, "userTypeId" bigint, CONSTRAINT "PK_4820ee76ad0ee4e537f1bdb4985" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "user_answer" ("id" BIGSERIAL NOT NULL, "answer" character varying NOT NULL, "order" SERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "userId" bigint, "questionId" bigint, CONSTRAINT "PK_37b32f666e59572775b1b020fb5" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_question" ADD CONSTRAINT "FK_286f638f907dd515da07e116a0c" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_question" ADD CONSTRAINT "FK_5539ae9ea514653630a61f7b602" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_question" ADD CONSTRAINT "FK_c0dae07766b3b2f88fe1680d232" FOREIGN KEY ("userTypeId") REFERENCES "user_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_answer" ADD CONSTRAINT "FK_1b2b3ebe440890f9e0c93420877" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_answer" ADD CONSTRAINT "FK_4333f41c4fc441ddb4ba0cc9f2d" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_answer" ADD CONSTRAINT "FK_39bb21c637a8c11e2f3abd527e6" FOREIGN KEY ("questionId") REFERENCES "user_question"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `CREATE TABLE "registration_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "registrationType" character varying NOT NULL, "organizationId" bigint, CONSTRAINT "REL_e1b6d4be49203cd549cfccc373" UNIQUE ("organizationId"), CONSTRAINT "PK_e9d3d9c021c9b57e9642813eb99" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_c0470ae77af9716c808cb4e42d" ON "registration_type" ("organizationId", "code") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_a3c7869d99d4ae381e21dd5423" ON "registration_type" ("organizationId", "registrationType") `,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD "registrationTypeId" bigint`,
    );
    await queryRunner.query(
      `ALTER TABLE "registration_type" ADD CONSTRAINT "FK_e1b6d4be49203cd549cfccc3731" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_5698b3eb332bccf382375563e9a" FOREIGN KEY ("registrationTypeId") REFERENCES "registration_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );

    await queryRunner.query(
      `DROP INDEX "public"."IDX_c0470ae77af9716c808cb4e42d"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_a3c7869d99d4ae381e21dd5423"`,
    );
    await queryRunner.query(
      `ALTER TABLE "registration_type" DROP CONSTRAINT "FK_e1b6d4be49203cd549cfccc3731"`,
    );
    await queryRunner.query(
      `ALTER TABLE "registration_type" DROP CONSTRAINT "REL_e1b6d4be49203cd549cfccc373"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "registration_type_UNIQUE" ON "registration_type" ("organizationId", "registrationType") `,
    );
    await queryRunner.query(
      `ALTER TABLE "registration_type" ADD CONSTRAINT "FK_e1b6d4be49203cd549cfccc3731" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD "registrationCode" character varying`,
    );
    const registrationTypeKeys = Object.keys(REGISTRATION_TYPE).filter((v) =>
      isNaN(Number(v)),
    );

    for (const key of registrationTypeKeys) {
      await queryRunner.query(`
              INSERT INTO ${DB_TABLES.REGISTRATION_TYPE} (id, code, "organizationId", "registrationType") VALUES (${REGISTRATION_TYPE[key]}, '${key}', 1, '${key}');
            `);
    }

    await queryRunner.query(
      `ALTER TABLE "user" ADD "parentGuardianEmail" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD "parentGuardianEmailSentAt" TIMESTAMP`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" DROP COLUMN "registrationCode"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP COLUMN "parentGuardianEmailSentAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP COLUMN "parentGuardianEmail"`,
    );
  }
}
