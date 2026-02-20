import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class AddNewEmailTemplates1734597794040 implements MigrationInterface {
  name = 'AddNewEmailTemplates1734597794040';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            INSERT INTO "${DB_TABLES.EMAIL_TEMPLATE}" ("id", "subject", "text", "purposeDescription", "organizationId", "languageId")
VALUES 
(11, '🌟 Important: Complete {{studentFirstName}}''s Writing Program Registration', 'Dear Parent/Guardian,<br><br>

{{studentFirstName}} {{studentLastName}} has shown interest in joining our writing program! Since {{studentFirstName}} is under 13, we need your help to complete the registration process.<br><br>

Student Information:<br>
- Name: {{studentFirstName}} {{studentLastName}}<br>
- Registration Code: {{studentRegistrationCode}}<br><br>

Next Steps:<br>
1. Create your parent account at {{portalUrl}}<br>
2. Complete the student registration details<br><br>

We take youth privacy seriously and require parental oversight for all our young writers.<br><br>

Questions? Our support team is here to help you every step of the way!', 'Parent account creation needed - student under 13.', 1, 1),
(12, '📝 Complete {{studentFirstName}}''s Writing Program Setup', 'Dear Parent/Guardian,<br><br>

We''re excited that {{studentFirstName}} {{studentLastName}} wants to join our writing program! Since you already have an account with us, completing the registration will be quick and easy.<br><br>

Registration Details:<br>
- Student Name: {{studentFirstName}} {{studentLastName}}<br>
- Student Registration Code: {{studentRegistrationCode}}<br>

We''re looking forward to welcoming {{studentFirstName}} to our community of young writers!<br><br>

Need assistance? Our support team is ready to help!', 'Parent exists - complete student registration for under 13.', 1, 1),
(13, '🎉 Welcome to our writing community!', 'Dear Parent/Guardian,<br><br>

Great news! {{studentFirstName}} {{studentLastName}} has been registered for our writing program! We''re thrilled to welcome them to our community of young writers.<br><br>

Student Details:<br>
- Name: {{studentFirstName}} {{studentFirstName}}<br>
- Registration Code: {{studentRegistrationCode}}<br><br>

We''re excited to be part of {{studentFirstName}}''s writing journey! Our program offers personalized coaching, engaging assignments, and the opportunity to get published.<br><br>

Please save this registration code for your records. If you have any questions, our support team is here to help!<br><br>

Welcome aboard!', 'Parent not exist - notification of student over 13 registration.', 1, 1),
(14, '🎉 New student registered!', 'Dear Parent/Guardian,<br><br>

We''re excited to be part of {{studentFirstName}}''s writing journey! Our program offers personalized coaching, engaging assignments, and the opportunity to get published.<br><br>

Please save this registration code for your records.<br><br>

Need help? Our support team is always ready to assist.', 'Parent exists - notification of student over 13 registration.', 1, 1);
          `);

    await queryRunner.query(`
            INSERT INTO "${DB_TABLES.EMAIL_STATUS}" ("id", "code", "emailStatus", "textColor", "boxColor", "languageId")
            VALUES 
            (11, 'STUDENT_REGISTRATION', 'Student Registration', '#000000', '#FFC107', 1)
            ON CONFLICT ("id") DO UPDATE
            SET "code" = EXCLUDED.code, "emailStatus" = EXCLUDED."emailStatus", "textColor" = EXCLUDED."textColor", "boxColor" = EXCLUDED."boxColor", "languageId" = EXCLUDED."languageId"
          `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
