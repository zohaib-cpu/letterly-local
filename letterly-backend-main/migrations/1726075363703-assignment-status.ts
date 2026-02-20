import { MigrationInterface, QueryRunner } from 'typeorm';

export class AssignmentStatus1726075363703 implements MigrationInterface {
  name = 'AssignmentStatus1726075363703';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "assignment_status" DROP CONSTRAINT "FK_04a22a08c56a3df5fbd62c88af1"`,
    );

    await queryRunner.query(
      `ALTER TABLE "assignment_status" ADD CONSTRAINT "UQ_04a22a08c56a3df5fbd62c88af1" UNIQUE ("assignmentId")`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_2b8b768c44288b2a64abebcb9f" ON "assignment_status" ("userId", "assignmentId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_status" ADD CONSTRAINT "FK_04a22a08c56a3df5fbd62c88af1" FOREIGN KEY ("assignmentId") REFERENCES "assignment"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "assignment_status" DROP CONSTRAINT "FK_04a22a08c56a3df5fbd62c88af1"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_2b8b768c44288b2a64abebcb9f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_status" DROP CONSTRAINT "UQ_04a22a08c56a3df5fbd62c88af1"`,
    );

    await queryRunner.query(
      `ALTER TABLE "assignment_status" ADD CONSTRAINT "FK_04a22a08c56a3df5fbd62c88af1" FOREIGN KEY ("assignmentId") REFERENCES "assignment"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
