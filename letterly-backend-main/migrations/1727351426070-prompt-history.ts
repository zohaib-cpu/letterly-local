import { MigrationInterface, QueryRunner } from 'typeorm';

export class PromptHistory1727351426070 implements MigrationInterface {
  name = 'PromptHistory1727351426070';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "prompt_history" ("id" BIGSERIAL NOT NULL, "message" character varying NOT NULL, "response" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "promptId" bigint, CONSTRAINT "PK_291b6ddeba015a5c9089aeab7d9" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "prompt_history" ADD CONSTRAINT "FK_02d7f19c8aa09e2d78278d7fc21" FOREIGN KEY ("promptId") REFERENCES "prompt"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "prompt_history" DROP CONSTRAINT "FK_02d7f19c8aa09e2d78278d7fc21"`,
    );
    await queryRunner.query(`DROP TABLE "prompt_history"`);
  }
}
