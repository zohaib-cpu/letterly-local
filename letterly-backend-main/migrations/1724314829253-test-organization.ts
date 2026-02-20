import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';
import { ORGANIZATION_CATEGORY } from '../src/organizations/constants/organization-category.constant';

export class TestOrganization1724314829253 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(ORGANIZATION_CATEGORY)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `INSERT INTO public.${DB_TABLES.ORGANIZATION_CATEGORY} (id, code, "organizationCategoryName", "languageId") VALUES (${ORGANIZATION_CATEGORY[key]}, '${key}', '${key}', 1);`,
        );
      });

    await queryRunner.query(`INSERT INTO public.${DB_TABLES.ORGANIZATION} (
	"organizationName", "organizationShortName", "meetingPortal", "pointOfContactName", "pointOfContactPhoneNumber", "pointOfContactEmailAddress", color, notes, active, "order", "organizationCategoryId", "languageId")
	VALUES ('test', 'test', true, 'Wojciech Sapiechowski', '+48519685438', 'wojciech@sapiechowski.pl', 'green', 'Notes', true, 1, ${ORGANIZATION_CATEGORY.LETTERLY}, 1);`);

    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.DOCUMENT_BUCKET} (id, "bucketName", "bucketId", "organizationId") VALUES (1, 'org-1-abc-1723637188040', 'org-1-abc-1723637188040', 1);`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Add cleanup logic here
    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.ORGANIZATION} WHERE "organizationName" = 'test';`,
    );
    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.ORGANIZATION_CATEGORY};`,
    );
    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.DOCUMENT_BUCKET} WHERE "bucketName" = 'org-1-abc-1723637188040';`,
    );
  }
}
