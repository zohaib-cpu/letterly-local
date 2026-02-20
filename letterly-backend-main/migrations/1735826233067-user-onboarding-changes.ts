import { MigrationInterface, QueryRunner } from 'typeorm';
import { USER_LINK_STATUS } from '../src/user/constants/user-link-status.constant';
import { DB_TABLES } from '../src/config/db-tables';
import { REGISTRATION_TYPE } from '../src/user/constants/registration-type.entity';
import { EMAIL_STATUS } from '../src/emails/constants/email-status.constant';
import { EMAIL_TEMPLATES } from '../src/emails/constants/email-templates.constant';

export class UserOnboardingChanges1735826233067 implements MigrationInterface {
  name = 'UserOnboardingChanges1735826233067';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.USER_LINK_STATUS} (id, code, status) VALUES (${USER_LINK_STATUS.INVITED}, 'INVITED', 'INVITED') ON CONFLICT (id) DO UPDATE SET code = EXCLUDED.code, status = EXCLUDED.status`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD COLUMN IF NOT EXISTS "copyAddressFromParent" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.REGISTRATION_TYPE} (id, code, "registrationType", "organizationId") VALUES (${REGISTRATION_TYPE.STUDENT_ONBOARDING_BY_PARENT}, 'STUDENT_ONBOARDING_BY_PARENT', 'STUDENT_ONBOARDING_BY_PARENT', 1) ON CONFLICT (id) DO UPDATE SET code = EXCLUDED.code, "registrationType" = EXCLUDED."registrationType", "organizationId" = EXCLUDED."organizationId"`,
    );
    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.EMAIL_STATUS} (id, code, "emailStatus", "languageId", "textColor", "boxColor") VALUES (${EMAIL_STATUS.STUDENT_INVITATION}, 'STUDENT_INVITATION', 'STUDENT_INVITATION', 1, '#000000', '#FFC107') ON CONFLICT (id) DO UPDATE SET code = EXCLUDED.code, "emailStatus" = EXCLUDED."emailStatus", "languageId" = EXCLUDED."languageId", "textColor" = EXCLUDED."textColor", "boxColor" = EXCLUDED."boxColor"`,
    );
    await queryRunner.query(`
      INSERT INTO "${DB_TABLES.EMAIL_TEMPLATE}" ("id", "subject", "text", "purposeDescription", "organizationId", "languageId")
VALUES 
(${EMAIL_TEMPLATES.STUDENT_INVITATION}, '🎉 Welcome to Our Writing Program, {{studentFirstName}}', 'Dear {{studentFirstName}},<br><br>

Welcome to our writing program! We’re excited to have you join us on this journey.<br><br>

<b>Here’s What to Do Next:</b><br>
Please <a href="{{portalUrl}}">click here</a> to login into the Letterly student portal.<br><br>

<b>Why Accept the Connection?</b><br>
This ensures your parent/guardian will be able to monitor your progress and support you throughout the program.<br><br>

If you have any questions or need help, our support team is here to assist you.<br><br>

We look forward to seeing you thrive!<br><br>
Need help? Our support team is here to assist you!

', 'Accept student-parent connection', 1, 1)
ON CONFLICT ("id") DO UPDATE SET "subject" = EXCLUDED."subject", "text" = EXCLUDED."text", "purposeDescription" = EXCLUDED."purposeDescription", "organizationId" = EXCLUDED."organizationId", "languageId" = EXCLUDED."languageId";
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" DROP COLUMN "copyAddressFromParent"`,
    );
    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.USER_LINK_STATUS} WHERE id = ${USER_LINK_STATUS.INVITED}`,
    );
    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.REGISTRATION_TYPE} WHERE id = ${REGISTRATION_TYPE.STUDENT_ONBOARDING_BY_PARENT}`,
    );
    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.EMAIL_STATUS} WHERE id = ${EMAIL_STATUS.STUDENT_INVITATION}`,
    );
    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.EMAIL_TEMPLATE} WHERE id = ${EMAIL_TEMPLATES.STUDENT_INVITATION}`,
    );
  }
}
