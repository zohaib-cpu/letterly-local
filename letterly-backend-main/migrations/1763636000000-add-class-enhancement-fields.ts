import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddClassEnhancementFields1763636000000
  implements MigrationInterface
{
  name = 'AddClassEnhancementFields1763636000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Add classOverview column (TEXT for formatted content with paragraphs and bullets)
    await queryRunner.query(
      `ALTER TABLE "class" ADD "classOverview" TEXT`,
    );

    // Add whatYoullLearn column (TEXT array for bullet points)
    await queryRunner.query(
      `ALTER TABLE "class" ADD "whatYoullLearn" TEXT[]`,
    );

    // Add relatedBootcampCourseId column (nullable FK to course table)
    await queryRunner.query(
      `ALTER TABLE "class" ADD "relatedBootcampCourseId" bigint`,
    );

    // Add foreign key constraint for relatedBootcampCourseId
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "FK_class_related_bootcamp_course" FOREIGN KEY ("relatedBootcampCourseId") REFERENCES "course"("id") ON DELETE SET NULL ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop foreign key constraint first
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "FK_class_related_bootcamp_course"`,
    );

    // Drop columns
    await queryRunner.query(
      `ALTER TABLE "class" DROP COLUMN "relatedBootcampCourseId"`,
    );
    await queryRunner.query(`ALTER TABLE "class" DROP COLUMN "whatYoullLearn"`);
    await queryRunner.query(`ALTER TABLE "class" DROP COLUMN "classOverview"`);
  }
}

