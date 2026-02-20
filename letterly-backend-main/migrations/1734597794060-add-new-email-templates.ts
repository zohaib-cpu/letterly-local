import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class AddNewEmailTemplates1734597794060 implements MigrationInterface {
  name = 'AddNewEmailTemplates1734597794060';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            INSERT INTO "${DB_TABLES.EMAIL_TEMPLATE}" ("id", "subject", "text", "purposeDescription", "organizationId", "languageId")
VALUES 
(16, '🤝 Accept Connection with {{studentFirstName}}', 'Dear Parent/Guardian,<br><br>

{{studentFirstName}} {{studentLastName}} has registered for our writing program and listed you as their parent/guardian.<br><br>

Student Information:<br>
- Name: {{studentFirstName}} {{studentLastName}}<br>

Next Steps:<br><br>
1. Visit our portal<br>
2. Review pending connection request<br>
3. Accept the connection<br><br>

OR <br><br>

1. Click on the link {{portalUrl}} to accept the connection<br><br>

Accepting this connection will allow you to monitor {{studentFirstName}}''s progress and manage their account settings.<br><br>

Need help? Our support team is here to assist you!', 'Accept student-parent connection', 1, 1);
          `);

    await queryRunner.query(`
            INSERT INTO "${DB_TABLES.EMAIL_STATUS}" ("id", "code", "emailStatus", "textColor", "boxColor", "languageId")
            VALUES 
            (13, 'PARENT_ACCEPT_RELATION', 'Parent Accept Relation', '#000000', '#FFC107', 1)
            ON CONFLICT ("id") DO UPDATE
            SET "code" = EXCLUDED.code, "emailStatus" = EXCLUDED."emailStatus", "textColor" = EXCLUDED."textColor", "boxColor" = EXCLUDED."boxColor", "languageId" = EXCLUDED."languageId"
          `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
