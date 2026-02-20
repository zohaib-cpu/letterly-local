import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUserClassCoachTable1744789615183 implements MigrationInterface {
  name = 'AddUserClassCoachTable1744789615183';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "user_class_coach" ("id" BIGSERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "userId" bigint, "classId" bigint, "coachId" bigint, CONSTRAINT "PK_477e5048ae50bc84ffe49255d59" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_class_coach" ADD CONSTRAINT "FK_a6de3f3df95e72f7a2030a990c2" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_class_coach" ADD CONSTRAINT "FK_446a8af243e271a4d7965d913ac" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_class_coach" ADD CONSTRAINT "FK_9d2894241ce7c501d836b5a7aae" FOREIGN KEY ("classId") REFERENCES "class"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_class_coach" ADD CONSTRAINT "FK_f1ed8a1b511b30f7be60484a851" FOREIGN KEY ("coachId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_class_coach" DROP CONSTRAINT "FK_f1ed8a1b511b30f7be60484a851"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_class_coach" DROP CONSTRAINT "FK_9d2894241ce7c501d836b5a7aae"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_class_coach" DROP CONSTRAINT "FK_446a8af243e271a4d7965d913ac"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_class_coach" DROP CONSTRAINT "FK_a6de3f3df95e72f7a2030a990c2"`,
    );
    await queryRunner.query(`DROP TABLE "user_class_coach"`);
  }
}
