import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class AddEmailTemplateInviteFriends1732780659945
  implements MigrationInterface
{
  name = 'AddEmailTemplateInviteFriends1732780659945';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            INSERT INTO "${DB_TABLES.EMAIL_TEMPLATE}" ("id", "subject", "text", "purposeDescription", "organizationId", "languageId")
VALUES 
(10, '✨ Join me on my writing adventure! Special invite inside', 'Hey there!<br><br>

Guess what? {{studentName}} thinks you''d be an amazing addition to our writing community! 🌟<br><br>

I''ve been having such a fantastic time developing my writing skills, working with awesome coaches, and seeing my articles get published. Now, I want you to join in on the fun!<br><br>

Here''s what you''ll get to experience:<br>
- Personal coaching from experienced writers<br>
- Fun, engaging writing assignments<br>
- The thrill of seeing your work published<br>
- A supportive community of young writers<br><br>

Ready to start your writing journey? Click here to begin: {{onboardingUrl}}<br><br>

Can''t wait to see what amazing stories you''ll create!<br><br>

Happy writing!<br>
{{studentName}}', 'This is a student referral invitation email.', 1, 1);
          `);

    await queryRunner.query(`
      INSERT INTO "${DB_TABLES.EVENT_ACTION_TYPE}" ("id", "code", "action", "languageId")
      VALUES 
      (8, 'INVITE_FRIENDS', 'Invite Friends', 1)  
      ON CONFLICT ("id") DO UPDATE
      SET "code" = EXCLUDED.code, "action" = EXCLUDED."action", "languageId" = EXCLUDED."languageId"
    `);

    await queryRunner.query(`
      INSERT INTO "${DB_TABLES.EVENT_RECORD_TYPE}" ("id", "code", "tableType", "eventActionTypeId")
      VALUES 
      (12, 'INVITE_FRIENDS', 'user', 8)
      ON CONFLICT ("id") DO UPDATE
      SET "code" = EXCLUDED.code, "tableType" = EXCLUDED."tableType", "eventActionTypeId" = EXCLUDED."eventActionTypeId"
    `);

    await queryRunner.query(`
      INSERT INTO "${DB_TABLES.EMAIL_STATUS}" ("id", "code", "emailStatus", "textColor", "boxColor", "languageId")
      VALUES 
      (10, 'INVITE_FRIENDS', 'Invite Friends', '#000000', '#FFC107', 1)
      ON CONFLICT ("id") DO UPDATE
      SET "code" = EXCLUDED.code, "emailStatus" = EXCLUDED."emailStatus", "textColor" = EXCLUDED."textColor", "boxColor" = EXCLUDED."boxColor", "languageId" = EXCLUDED."languageId"
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
