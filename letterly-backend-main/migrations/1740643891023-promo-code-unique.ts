import { MigrationInterface, QueryRunner } from 'typeorm';

export class PromoCodeUnique1740643891023 implements MigrationInterface {
  name = 'PromoCodeUnique1740643891023';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."promoCode_organization_UNIQUE"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "promoCode_organization_UNIQUE" ON "promo_code" ("promoCode", "organizationId") WHERE "courseId" IS NULL`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "promoCode_organization_course_UNIQUE" ON "promo_code" ("promoCode", "organizationId", "courseId") WHERE "courseId" IS NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."promoCode_organization_course_UNIQUE"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."promoCode_organization_UNIQUE"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "promoCode_organization_UNIQUE" ON "promo_code" ("promoCode", "organizationId")`,
    );
  }
}
