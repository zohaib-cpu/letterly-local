import { MigrationInterface, QueryRunner } from 'typeorm';

export class MatrixIndex1732728293669 implements MigrationInterface {
  name = 'MatrixIndex1732728293669';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."org_student_class_topic_knowledge_point_UNIQUE"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_student_class_topic_knowledge_point_created_at_UNIQUE" ON "matrix" ("organizationId", "studentId", "classTopicId", "knowledgePointId", "createdAt") `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."org_student_class_topic_knowledge_point_created_at_UNIQUE"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_student_class_topic_knowledge_point_UNIQUE" ON "matrix" ("organizationId", "studentId", "knowledgePointId", "classTopicId") `,
    );
  }
}
