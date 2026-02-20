import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class ExampleClass1725371146238 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.CLASS} (id, "className", "closedAt", "startAt", duration, "endAt", closed, active, "createdAt", "updatedAt", "deletedAt", "organizationId", "languageId", "classTypeId", "largePictureId", "smallPictureId", "iconPictureId") VALUES (1, 'Test class', null, '2025-01-01', 12345, '2025-01-02', false, true, now(), now(), null, 1, 1, 1, null, null, null);`,
    );

    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.TOPIC}(id, "topicName", "createdAt", "updatedAt", "deletedAt", "organizationId", "languageId") VALUES (1, 'Test topic', now(), now(), null, 1, 1);`,
    );

    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.USER_EMAIL} (id, email, validated, "createdAt", "updatedAt", "deletedAt") VALUES (1, 'sapcik+student@gmail.com', true, '2024-09-03 18:51:48.745394', '2024-09-03 18:51:48.745394', NULL);`,
    );

    await queryRunner.query(
      `INSERT INTO public."${DB_TABLES.USER}" (id, "platformId", "cognitoUsername", "cognitoId", "firstName", "middleName", "lastName", suffix, address1, address2, "sameAsBillingAddress", "billingAddress1", "billingAddress2", "dateOfBirth", age, "globalToken", "bioDescription", "tutoringClassAssigned", active, "createdAt", "updatedAt", "deletedAt", "organizationId", "userTypeId", "cityId", "countryId", "stateProvinceId", "postalCodeId", "billingCityId", "billingCountryId", "billingStateProvinceId", "billingPostalCodeId", "userEmailId", "userPhoneId", "groupNumberId", "bioPictureId", "userLinkStatusTypeId", "primaryContactUserId") VALUES (1, 378538917682, 'sapcik_student', '7215c4a4-e061-7092-631c-a526094da564', 'Wojciech', NULL, 'Sapiechowski', NULL, NULL, NULL, true, NULL, NULL, NULL, NULL, '6ec95da4543fc3ca939bf19a2a44285d545b9e179f83ae797e5ca50b105e0d3313d8dfa3ff29050e40ce3ff540c6dbac518022a02f9df3f0dd335000c41c4dbb5ca083daad96d5a3d7f7b8c8103c886edf17689842a737f378fcf1050561774bcb61c6d1', NULL, NULL, true, '2024-09-03 18:51:48.745394', '2024-09-03 18:51:48.745394', NULL, 1, 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 1, NULL, NULL, NULL, NULL, NULL);`,
    );

    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.USER_EMAIL} (id, email, validated, "createdAt", "updatedAt", "deletedAt") VALUES (2, 'sapcik+coach@gmail.com', true, '2024-09-03 18:51:48.745394', '2024-09-03 18:51:48.745394', NULL);`,
    );

    await queryRunner.query(
      `INSERT INTO public."${DB_TABLES.USER}" (id, "platformId", "cognitoUsername", "cognitoId", "firstName", "middleName", "lastName", suffix, address1, address2, "sameAsBillingAddress", "billingAddress1", "billingAddress2", "dateOfBirth", age, "globalToken", "bioDescription", "tutoringClassAssigned", active, "createdAt", "updatedAt", "deletedAt", "organizationId", "userTypeId", "cityId", "countryId", "stateProvinceId", "postalCodeId", "billingCityId", "billingCountryId", "billingStateProvinceId", "billingPostalCodeId", "userEmailId", "userPhoneId", "groupNumberId", "bioPictureId", "userLinkStatusTypeId", "primaryContactUserId") VALUES (2, 328538917682, 'sapcik_coach', '12f554c4-f0a1-7074-8d41-e812d30780b9', 'Wojciechowski', NULL, 'Sapiechowski', NULL, NULL, NULL, true, NULL, NULL, NULL, NULL, 'fe42ac3bb3c6f4a201d7184739502cb8fb5bdf7d24cdd79a1e56c2412bac62cac6477af481c0eed01a633053e00019d1b622525839f1eec7f6dda05ea920c1a5da8a97c652a7d2a666021c376ad5ac261bffd59841488f79ae9d7713dead4f00de65604d', NULL, NULL, true, '2024-09-03 18:51:48.745394', '2024-09-03 18:51:48.745394', NULL, 1, 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 2, NULL, NULL, NULL, NULL, NULL);`,
    );

    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.CLASS_TOPIC}(id, description, title, "averageGrade", "averageGradeTime", active, closed, archive, "archivedAt", "createdAt", "updatedAt", "deletedAt", "organizationId", "languageId", "classId", "topicId", "coachId", "imageId", "publicationTypeId") VALUES (1, 'Init test', 'Test init', 0, now(), true, false, false, null, now(), now(), null, 1, 1, 1, 1, 2, null, 1);`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.CLASS} WHERE id = 1;`,
    );

    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.TOPIC} WHERE id = 1;`,
    );

    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.USER_EMAIL} WHERE id = 1;`,
    );

    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.USER_EMAIL} WHERE id = 2;`,
    );

    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.USER} WHERE id = 1;`,
    );

    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.USER} WHERE id = 2;`,
    );

    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.CLASS_TOPIC} WHERE id = 1;`,
    );
  }
}
