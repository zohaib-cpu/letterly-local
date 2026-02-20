import { MigrationInterface, QueryRunner } from 'typeorm';

export class FixesIndexesForClassTopics1726217062613
  implements MigrationInterface
{
  name = 'FixesIndexesForClassTopics1726217062613';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "class_topic" DROP CONSTRAINT "FK_abcafb3acacf04ddc354bf33ce0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" DROP CONSTRAINT "REL_abcafb3acacf04ddc354bf33ce"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" ADD CONSTRAINT "FK_abcafb3acacf04ddc354bf33ce0" FOREIGN KEY ("publicationTypeId") REFERENCES "publication_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "class_topic" DROP CONSTRAINT "FK_abcafb3acacf04ddc354bf33ce0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" ADD CONSTRAINT "REL_abcafb3acacf04ddc354bf33ce" UNIQUE ("publicationTypeId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" ADD CONSTRAINT "FK_abcafb3acacf04ddc354bf33ce0" FOREIGN KEY ("publicationTypeId") REFERENCES "publication_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
