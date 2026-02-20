import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class CreateSystemUser1762855000000 implements MigrationInterface {
  name = 'CreateSystemUser1762855000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // First, create the user_email record if it doesn't exist
    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.USER_EMAIL} (id, email, validated, "createdAt", "updatedAt", "deletedAt") 
       VALUES (9999999999, 'superadmin@letterly.io', true, '2024-12-03 07:31:56.579816', '2024-12-03 07:31:56.579816', NULL)
       ON CONFLICT (id) DO NOTHING;`,
    );

    // Then, create the system user if it doesn't exist
    await queryRunner.query(
      `INSERT INTO public."${DB_TABLES.USER}" (
        id, 
        "platformId", 
        "cognitoUsername", 
        "cognitoId", 
        "firstName", 
        "middleName", 
        "lastName", 
        suffix, 
        address1, 
        address2, 
        "sameAsBillingAddress", 
        "billingAddress1", 
        "billingAddress2", 
        "dateOfBirth", 
        age, 
        "globalToken", 
        "bioDescription", 
        "tutoringClassAssigned", 
        active, 
        "createdAt", 
        "updatedAt", 
        "deletedAt", 
        "organizationId", 
        "userTypeId", 
        "cityId", 
        "countryId", 
        "stateProvinceId", 
        "postalCodeId", 
        "billingCityId", 
        "billingCountryId", 
        "billingStateProvinceId", 
        "billingPostalCodeId", 
        "userEmailId", 
        "userPhoneId", 
        "groupNumberId", 
        "bioPictureId", 
        "userLinkStatusTypeId", 
        "primaryContactUserId",
        "emailPendingVerification",
        "phonePendingVerification",
        "householdId",
        "registrationTypeId",
        "registrationCode",
        "parentGuardianEmail",
        "parentGuardianEmailSentAt",
        "userLinkStatusId",
        "isFirstLogin",
        "copyAddressFromParent",
        "viralLoopsReferrer",
        "viralLoopsInvited",
        "viralLoopsPurchaser",
        "viralLoopsReferralCode",
        "timeZoneId",
        "termsAcceptedAt",
        "smsAcceptedAt",
        "isPasswordExpired",
        "googleUserId"
      ) VALUES (
        999999999,
        434343400328,
        '643804b8-20d1-70a6-a861-f1da6de4355b',
        '643804b8-20d1-70a6-a861-f1da6de4355b',
        'Application',
        NULL,
        'Letterly',
        NULL,
        NULL,
        NULL,
        true,
        NULL,
        NULL,
        '2000-01-01',
        34,
        NULL,
        NULL,
        NULL,
        false,
        '2024-12-03 07:31:56.579816',
        '2024-12-03 07:32:23.507685',
        NULL,
        1,
        0,
        NULL,
        NULL,
        NULL,
        NULL,
        NULL,
        NULL,
        NULL,
        NULL,
        9999999999,
        NULL,
        NULL,
        NULL,
        NULL,
        NULL,
        NULL,
        NULL,
        NULL,
        NULL,
        NULL,
        NULL,
        NULL,
        1,
        true,
        true,
        NULL,
        NULL,
        false,
        NULL,
        NULL,
        NULL,
        NULL,
        false,
        NULL
      )
      ON CONFLICT (id) DO NOTHING;`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Delete the system user first
    await queryRunner.query(
      `DELETE FROM public."${DB_TABLES.USER}" WHERE id = 999999999;`,
    );

    // Then delete the user_email
    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.USER_EMAIL} WHERE id = 9999999999;`,
    );
  }
}

