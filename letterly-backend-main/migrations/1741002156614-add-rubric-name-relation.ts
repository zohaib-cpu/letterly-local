import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddRubricNameRelation1741002156614 implements MigrationInterface {
  name = 'AddRubricNameRelation1741002156614';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "class_topic" ADD "rubricNameId" bigint`,
    );
    await queryRunner.query(`ALTER TABLE "class" ADD "rubricNameId" bigint`);
    await queryRunner.query(
      `ALTER TABLE "organization" ADD "rubricNameId" bigint`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" ADD CONSTRAINT "FK_c4bf7bf4198a26aa72fd195d682" FOREIGN KEY ("rubricNameId") REFERENCES "rubric_name"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "FK_6be53d98d394d43fa03c6d5fcd2" FOREIGN KEY ("rubricNameId") REFERENCES "rubric_name"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" ADD CONSTRAINT "FK_0a64ddfc22b713be8eb75e77457" FOREIGN KEY ("rubricNameId") REFERENCES "rubric_name"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "organization" DROP CONSTRAINT "FK_0a64ddfc22b713be8eb75e77457"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "FK_6be53d98d394d43fa03c6d5fcd2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" DROP CONSTRAINT "FK_c4bf7bf4198a26aa72fd195d682"`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" DROP COLUMN "rubricNameId"`,
    );
    await queryRunner.query(`ALTER TABLE "class" DROP COLUMN "rubricNameId"`);
    await queryRunner.query(
      `ALTER TABLE "class_topic" DROP COLUMN "rubricNameId"`,
    );
  }
}
