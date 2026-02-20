import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class AddNewEmailTemplates1734597794050 implements MigrationInterface {
  name = 'AddNewEmailTemplates1734597794050';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            INSERT INTO "${DB_TABLES.EMAIL_TEMPLATE}" ("id", "subject", "text", "purposeDescription", "organizationId", "languageId")
VALUES 
(15, '💳 Course Payment Required for {{studentFirstName}}''s Writing Program', 'Dear Parent/Guardian,<br><br>

{{studentFirstName}} {{studentLastName}} has registered, and we need your help to complete the course payment process.<br><br>

Student Information:<br>
- Name: {{studentFirstName}} {{studentLastName}}<br>

Next Steps:<br>
1. Visit our portal to complete payment at {{portalUrl}} - make sure to create an account if you don''t have one yet.<br>
2. Select and complete payment for {{studentFirstName}}''s courses<br><br>

Your payment will unlock specific course materials and allow {{studentFirstName}} to begin their writing journey with us.<br><br>

Need assistance with payment? Our support team is here to help!', 'Student requested course payment', 1, 1);
          `);

    await queryRunner.query(`
            INSERT INTO "${DB_TABLES.EMAIL_STATUS}" ("id", "code", "emailStatus", "textColor", "boxColor", "languageId")
            VALUES 
            (12, 'PARENT_COURSE_PAYMENT', 'Parent Course Payment', '#000000', '#FFC107', 1)
            ON CONFLICT ("id") DO UPDATE
            SET "code" = EXCLUDED.code, "emailStatus" = EXCLUDED."emailStatus", "textColor" = EXCLUDED."textColor", "boxColor" = EXCLUDED."boxColor", "languageId" = EXCLUDED."languageId"
          `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
