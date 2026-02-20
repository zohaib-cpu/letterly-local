import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class AddNewEmailTemplate1743435199927 implements MigrationInterface {
  name = 'AddNewEmailTemplate1743435199927';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            INSERT INTO "${DB_TABLES.EMAIL_TEMPLATE}" ("id", "subject", "text", "purposeDescription", "organizationId", "languageId")
VALUES 
(18, '👋 New Administrator Registration Pending Approval', 'Dear Super Administrator,<br><br>

A new administrator has registered and is waiting for your approval.<br><br>

Administrator Information:<br>
- Name: {{firstName}} {{lastName}}<br>
- Email: {{email}}<br>
- Organization: {{organizationName}}<br><br>

Next Steps:<br>
1. Review the administrator''s information<br>
2. Log in to the admin portal<br>
3. Navigate to the pending administrators section<br>
4. Approve or reject the registration<br><br>

You can also click here to review directly: {{portalUrl}}<br><br>

If you need any assistance, please contact our support team.<br><br>

Best regards,<br>
The Letterly Team', 'Notify super admin about new administrator registration', 1, 1);
          `);

    await queryRunner.query(`
            INSERT INTO "${DB_TABLES.EMAIL_STATUS}" ("id", "code", "emailStatus", "textColor", "boxColor", "languageId")
            VALUES 
            (15, 'ADMIN_REGISTRATION_PENDING', 'Administrator Registration Pending', '#000000', '#FFC107', 1)
            ON CONFLICT ("id") DO UPDATE
            SET "code" = EXCLUDED.code, "emailStatus" = EXCLUDED."emailStatus", "textColor" = EXCLUDED."textColor", "boxColor" = EXCLUDED."boxColor", "languageId" = EXCLUDED."languageId"
          `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
