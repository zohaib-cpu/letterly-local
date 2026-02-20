import { MigrationInterface, QueryRunner } from 'typeorm';

export class Init1721982830926 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "language" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "applicationSupportsLanguage" boolean NOT NULL DEFAULT false, "languageName" character varying NOT NULL, "languageCode" character varying NOT NULL, CONSTRAINT "UQ_89cb2ad7b543ec674aa143fda6f" UNIQUE ("languageName"), CONSTRAINT "UQ_5b142fcd65b480aa738d85fa43d" UNIQUE ("languageCode"), CONSTRAINT "PK_cc0a99e710eb3733f6fb42b1d4c" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "organization_category" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "organizationCategoryName" character varying NOT NULL, "languageId" bigint, CONSTRAINT "PK_5a13c87e5b3030dae16de403c91" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "document_bucket" ("id" BIGSERIAL NOT NULL, "bucketName" character varying(255) NOT NULL, "bucketId" character varying(255) NOT NULL, "organizationId" bigint, CONSTRAINT "REL_8c9a1c9daf73d76569e55ba362" UNIQUE ("organizationId"), CONSTRAINT "PK_29ef932da5f57e59e8e9797b85c" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_bb9e1751c048d4de3744407309" ON "document_bucket" ("organizationId", "bucketName") `,
    );
    await queryRunner.query(
      `CREATE TABLE "reading_difficulty_level" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "level" integer NOT NULL, "description" character varying NOT NULL, "languageId" bigint, CONSTRAINT "UQ_2fba12c372d9be4e5a46ab7a4b5" UNIQUE ("description"), CONSTRAINT "PK_c6aca1b229b78d50769219128ff" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "document_access_permission" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "documentAccessPermissionName" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "languageId" bigint, CONSTRAINT "UQ_95e409ba3f66439f9eb6410019b" UNIQUE ("documentAccessPermissionName"), CONSTRAINT "PK_27694fde4e71c62cac06bb2f4c3" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_88a41f14e56a449202952977b1" ON "document_access_permission" ("languageId", "documentAccessPermissionName") `,
    );
    await queryRunner.query(
      `CREATE TABLE "document_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "documentTypeName" character varying NOT NULL, "fileExtensions" character varying array NOT NULL, "contentDisposition" character varying NOT NULL, "icon" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "languageId" bigint, CONSTRAINT "UQ_e0e141fb37e7b342e13b4262b06" UNIQUE ("documentTypeName"), CONSTRAINT "PK_2e1aa55eac1947ddf3221506edb" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_ba8bdff4348acd629150f262e3" ON "document_type" ("languageId", "documentTypeName") `,
    );
    await queryRunner.query(
      `INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        'letterly-local',
        'public',
        'document',
        'GENERATED_COLUMN',
        'publishedYear',
        'CASE WHEN "publishedAt" IS NOT NULL AND "published" = true THEN EXTRACT(YEAR FROM "publishedAt" AT TIME ZONE \'UTC\') ELSE NULL END',
      ],
    );
    await queryRunner.query(
      `INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        'letterly-local',
        'public',
        'document',
        'GENERATED_COLUMN',
        'publishedWeek',
        'CASE WHEN "publishedAt" IS NOT NULL AND "published" = true THEN EXTRACT(WEEK FROM "publishedAt" AT TIME ZONE \'UTC\') ELSE NULL END',
      ],
    );
    await queryRunner.query(
      `CREATE TABLE "document" ("id" BIGSERIAL NOT NULL, "documentPath" character varying NOT NULL, "url" character varying, "videoUrl" character varying, "published" boolean NOT NULL DEFAULT false, "publishedAt" TIMESTAMP WITH TIME ZONE, "publishedYear" integer GENERATED ALWAYS AS (CASE WHEN "publishedAt" IS NOT NULL AND "published" = true THEN EXTRACT(YEAR FROM "publishedAt" AT TIME ZONE 'UTC') ELSE NULL END) STORED, "publishedWeek" integer GENERATED ALWAYS AS (CASE WHEN "publishedAt" IS NOT NULL AND "published" = true THEN EXTRACT(WEEK FROM "publishedAt" AT TIME ZONE 'UTC') ELSE NULL END) STORED, "title" character varying NOT NULL, "order" SERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "documentBucketId" bigint, "documentTypeId" bigint, "pictureId" bigint, "readingDifficultyLevelId" bigint, "documentAccessPermissionId" bigint, CONSTRAINT "UQ_a17b1f68319c7b30da7c916531a" UNIQUE ("documentPath"), CONSTRAINT "PK_e57d3357f83f3cdc0acffc3d777" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_f782ff5508ee1685d1d7316724" ON "document" ("organizationId", "documentPath") `,
    );
    await queryRunner.query(
      `CREATE TABLE "configuration" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "configuration" jsonb NOT NULL, "organizationId" bigint, CONSTRAINT "UQ_8a6972e20f0c140a0b2582810e6" UNIQUE ("code"), CONSTRAINT "REL_0ebea625b9c070a9156d14964a" UNIQUE ("organizationId"), CONSTRAINT "PK_03bad512915052d2342358f0d8b" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "class_type" ("id" BIGSERIAL NOT NULL, "classType" character varying NOT NULL, "organizationId" bigint, "languageId" bigint, CONSTRAINT "PK_b5489b30b2f41adc68675c34440" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_64e9a6d7f78be8486b6a4972b3" ON "class_type" ("organizationId", "languageId", "classType") `,
    );
    await queryRunner.query(
      `CREATE TABLE "class" ("id" BIGSERIAL NOT NULL, "className" character varying NOT NULL, "closedAt" TIMESTAMP WITH TIME ZONE, "startAt" TIMESTAMP WITH TIME ZONE NOT NULL, "duration" character varying NOT NULL, "endAt" TIMESTAMP WITH TIME ZONE, "closed" boolean NOT NULL DEFAULT false, "active" boolean NOT NULL DEFAULT true, "deleted" boolean NOT NULL DEFAULT false, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "languageId" bigint, "classTypeId" bigint, "largePictureId" bigint, "smallPictureId" bigint, "iconPictureId" bigint, CONSTRAINT "REL_16dd1ed9745ef21a557894468a" UNIQUE ("classTypeId"), CONSTRAINT "REL_8048e1e5fbd64f8c526e6fc648" UNIQUE ("largePictureId"), CONSTRAINT "REL_de6d6403319e169b45ca2a6899" UNIQUE ("smallPictureId"), CONSTRAINT "REL_ff52bc34d294ecb9b46fa5f7db" UNIQUE ("iconPictureId"), CONSTRAINT "PK_0b9024d21bdfba8b1bd1c300eae" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_f33e7c770ae4a3495cf86968ea" ON "class" ("organizationId", "className") WHERE deleted = false`,
    );
    await queryRunner.query(
      `CREATE TABLE "organization" ("id" BIGSERIAL NOT NULL, "organizationName" character varying NOT NULL, "organizationShortName" character varying NOT NULL, "meetingPortal" boolean NOT NULL DEFAULT true, "pointOfContactName" character varying NOT NULL, "pointOfContactPhoneNumber" character varying NOT NULL, "pointOfContactEmailAddress" character varying NOT NULL, "color" character varying NOT NULL, "notes" character varying, "css" character varying, "active" boolean NOT NULL DEFAULT true, "order" SERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationCategoryId" bigint, "logoId" bigint, "languageId" bigint, CONSTRAINT "UQ_48d85bc1a0d23037ae4c1e27aae" UNIQUE ("organizationName"), CONSTRAINT "UQ_fce4cf3c8a3b2ef1bd2794d00fb" UNIQUE ("organizationShortName"), CONSTRAINT "PK_472c1f99a32def1b0abb219cd67" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "user_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "userType" character varying(255) NOT NULL, CONSTRAINT "UQ_326deb75d08ea0a2e03dafde264" UNIQUE ("userType"), CONSTRAINT "PK_1f9c6d05869e094dee8fa7d392a" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "country" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "countryName" character varying(255) NOT NULL, "countryCode" character varying(255) NOT NULL, "languageId" bigint, CONSTRAINT "PK_bf6e37c231c4f4ea56dcd887269" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_6fabfaf8f4188491dc535d8861" ON "country" ("languageId", "countryCode") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_42fbffc17323ca99d5a84be627" ON "country" ("languageId", "countryName") `,
    );
    await queryRunner.query(
      `CREATE TABLE "postal_code" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "postalCode" character varying(255) NOT NULL, "stateProvinceId" bigint, CONSTRAINT "UQ_6faaaa0844b9daa5d7e7a5853f0" UNIQUE ("postalCode"), CONSTRAINT "PK_79c1ec21abf07b9c4c6da16ec52" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "state_province" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "stateName" character varying(255) NOT NULL, "countryId" bigint, CONSTRAINT "UQ_69423794c49601b138453ea3c10" UNIQUE ("stateName"), CONSTRAINT "PK_a3a06cda8b6b17d285e045c8aab" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "city" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "cityName" character varying(255) NOT NULL, "stateProvinceId" bigint, CONSTRAINT "UQ_f77ea1709d85e893df88af2ed10" UNIQUE ("cityName"), CONSTRAINT "PK_b222f51ce26f7e5ca86944a6739" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "user_email" ("id" BIGSERIAL NOT NULL, "email" character varying NOT NULL, "validated" boolean NOT NULL DEFAULT false, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, CONSTRAINT "PK_95c07c16136adcfdcb8221c1fc9" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "user_phone" ("id" BIGSERIAL NOT NULL, "phoneNumber" character varying NOT NULL, "validated" boolean NOT NULL DEFAULT false, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_88b90c8d95eafd80b0af3726743" UNIQUE ("phoneNumber"), CONSTRAINT "PK_8b544a5b4edf9ab1e479c5466f3" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "group_number" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "groupNumber" character varying(255) NOT NULL, CONSTRAINT "UQ_5bc41142f3067baaaa7a576b124" UNIQUE ("groupNumber"), CONSTRAINT "PK_cd6bf0c120f17dc42ddd26d22de" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "user_link_status" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "status" character varying NOT NULL, CONSTRAINT "PK_b1dfe44236660649dadf36b36c1" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        'letterly-local',
        'public',
        'user',
        'GENERATED_COLUMN',
        'fullUserName',
        "\n      COALESCE(\"firstName\", '') || ' ' || \n      COALESCE(\"middleName\", '') || ' ' || \n      COALESCE(\"lastName\", '')\n    ",
      ],
    );
    await queryRunner.query(`CREATE TABLE "user" ("id" BIGSERIAL NOT NULL, "platformId" bigint NOT NULL DEFAULT generate_unique_id('user', 'platformId'), "cognitoUsername" character varying NOT NULL, "cognitoId" character varying NOT NULL, "firstName" character varying NOT NULL, "middleName" character varying, "lastName" character varying NOT NULL, "suffix" character varying, "fullUserName" text GENERATED ALWAYS AS (
      COALESCE("firstName", '') || ' ' || 
      COALESCE("middleName", '') || ' ' || 
      COALESCE("lastName", '')
    ) STORED NOT NULL, "address1" character varying, "address2" character varying, "sameAsBillingAddress" boolean NOT NULL DEFAULT true, "billingAddress1" character varying, "billingAddress2" character varying, "dateOfBirth" TIMESTAMP, "age" integer, "login" character varying, "hashedPassword" character varying, "passwordExpiration" TIMESTAMP WITH TIME ZONE, "passwordReset" character varying, "globalAccessCode" character varying, "bioDescription" character varying, "tutoringClassAssigned" boolean, "active" boolean NOT NULL DEFAULT true, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "userTypeId" bigint, "cityId" bigint, "countryId" bigint, "stateProvinceId" bigint, "postalCodeId" bigint, "billingCityId" bigint, "billingCountryId" bigint, "billingStateProvinceId" bigint, "billingPostalCodeId" bigint, "userEmailId" bigint, "userPhoneId" bigint, "groupNumberId" bigint, "bioPictureId" bigint, "userLinkStatusTypeId" bigint, "primaryContactUserId" bigint, CONSTRAINT "UQ_b530be1770fef0f5ccc56fc6217" UNIQUE ("platformId"), CONSTRAINT "UQ_2cc71ba61df80e6fae9450b3a22" UNIQUE ("cognitoUsername"), CONSTRAINT "UQ_01b0f80432b0f90776a2fcc2142" UNIQUE ("cognitoId"), CONSTRAINT "UQ_f975dde0ec675e6dca0d13e3204" UNIQUE ("globalAccessCode"), CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id"))`);
    await queryRunner.query(
      `CREATE TABLE "user_relationship_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "relationshipType" character varying(255) NOT NULL, "description" character varying NOT NULL, CONSTRAINT "UQ_6f3f7c0327148e7189991176bf2" UNIQUE ("relationshipType"), CONSTRAINT "PK_400ffc0485f9ff60606ef64f66a" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "user_onboarding" ("id" BIGSERIAL NOT NULL, "emailAddress" character varying NOT NULL, "onboarded" boolean NOT NULL DEFAULT false, "cohort" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, CONSTRAINT "REL_29e7da6f0a940604a3c959cb25" UNIQUE ("organizationId"), CONSTRAINT "PK_257c3b267f3b16db9ec6122d10d" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "user_link_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "userLinkType" character varying NOT NULL, "householdMember" boolean NOT NULL DEFAULT false, "description" character varying NOT NULL, "relationshipTypeId" bigint, CONSTRAINT "UQ_0147b4da4e0cbd2a32a25fe62ca" UNIQUE ("userLinkType"), CONSTRAINT "REL_06475b5a159c2b775952e18d41" UNIQUE ("relationshipTypeId"), CONSTRAINT "PK_103ee5b2f17512e30db2b947213" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "user_link_object_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "objectType" character varying(255) NOT NULL, CONSTRAINT "PK_9875e4d7ff59c0d01de2de97127" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "user_link" ("id" BIGSERIAL NOT NULL, "expirationDate" TIMESTAMP WITH TIME ZONE, "daysRemaining" integer, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "fromId" bigint, "toId" bigint, "userLinkTypeId" bigint, "userLinkObjectTypeId" bigint, "userLinkStatusId" bigint, CONSTRAINT "REL_7472330f0552eccc339cc7ed49" UNIQUE ("fromId"), CONSTRAINT "REL_f741c5ab3cd90afc2f7aab1de4" UNIQUE ("toId"), CONSTRAINT "REL_ce2c061885b73f5fbd2a28ebd6" UNIQUE ("userLinkTypeId"), CONSTRAINT "REL_3731311e83aadd8a9cd55a3afb" UNIQUE ("userLinkObjectTypeId"), CONSTRAINT "REL_5c00febfe75122b982a85bb22b" UNIQUE ("userLinkStatusId"), CONSTRAINT "PK_828c85bf5233c36a50012697ef9" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_01a0d879059a483b4de4c9a136" ON "user_link" ("fromId", "toId", "userLinkTypeId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "user_note" ("id" BIGSERIAL NOT NULL, "title" character varying NOT NULL, "note" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "userId" bigint, "authorIdId" bigint, CONSTRAINT "REL_236dbd155cee61376a01591357" UNIQUE ("userId"), CONSTRAINT "REL_f15040ab24b830e452c10d34eb" UNIQUE ("authorIdId"), CONSTRAINT "PK_de9eca07e8faa7006abc18152c6" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "service_provider" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "providerName" character varying NOT NULL, "userAttributeMatchDefinition" character varying NOT NULL, "providerAttributeMatchDefinition" character varying NOT NULL, "userTypeId" bigint, CONSTRAINT "UQ_3ad00f909e58f3c4604e8ecf1f0" UNIQUE ("providerName"), CONSTRAINT "REL_1c1024e551479573d29dd46843" UNIQUE ("userTypeId"), CONSTRAINT "PK_7610a92ca242cb29d96009caa19" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "service_provider_user" ("id" BIGSERIAL NOT NULL, "json" character varying NOT NULL, "serviceProviderId" bigint, "userId" bigint, CONSTRAINT "REL_b388200af755e16e3269a5f708" UNIQUE ("serviceProviderId"), CONSTRAINT "REL_329687c773ddf37abaa0fc257f" UNIQUE ("userId"), CONSTRAINT "PK_3e0914cbe907fa7430d3da84e84" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_45f446ff217af1e4732f7187cf" ON "service_provider_user" ("serviceProviderId", "userId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "attribute_data_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "dataTypeName" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "languageId" bigint, CONSTRAINT "PK_988b8c8d55891ea88af839b474f" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_ac703efa23649823e58e04bac3" ON "attribute_data_type" ("languageId", "dataTypeName") `,
    );
    await queryRunner.query(
      `CREATE TABLE "attribute" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "attributeName" character varying NOT NULL, "deleted" boolean NOT NULL DEFAULT false, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "languageId" bigint, "attributeDataTypeId" bigint, CONSTRAINT "PK_b13fb7c5c9e9dff62b60e0de729" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_005a4eedaa936afeb6f398ec4c" ON "attribute" ("organizationId", "languageId", "attributeName") `,
    );
    await queryRunner.query(
      `CREATE TABLE "user_attribute" ("id" BIGSERIAL NOT NULL, "value" character varying NOT NULL, "organizationId" bigint, "userId" bigint, "attributeId" bigint, CONSTRAINT "PK_be8a12fb9556425b0ff194ba5f9" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_1dbd117a03ab3d6f86d18835e3" ON "user_attribute" ("organizationId", "userId", "attributeId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "user_educational_background" ("id" BIGSERIAL NOT NULL, "order" SERIAL NOT NULL, "educationalSchool" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "userId" bigint, CONSTRAINT "UQ_286c3cc706debaf63e83b37ba22" UNIQUE ("educationalSchool"), CONSTRAINT "REL_b48f089026b4364b2423d3dbee" UNIQUE ("userId"), CONSTRAINT "PK_2bed8b7960d62179de22f445133" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_78373d0652f60222c2be3760bf" ON "user_educational_background" ("userId", "educationalSchool") `,
    );
    await queryRunner.query(
      `CREATE TABLE "topic" ("id" BIGSERIAL NOT NULL, "topicName" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "languageId" bigint, CONSTRAINT "PK_33aa4ecb4e4f20aa0157ea7ef61" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_c6f6f24d6d6254341ed3fe25ed" ON "topic" ("organizationId", "languageId", "topicName") `,
    );
    await queryRunner.query(
      `CREATE TABLE "publication_type" ("id" BIGSERIAL NOT NULL, "publicationType" character varying NOT NULL, "languageId" bigint, CONSTRAINT "PK_7ed367624a5d5eaab7a090a7580" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_7f996eecfc7f5a33e6538d3092" ON "publication_type" ("languageId", "publicationType") `,
    );
    await queryRunner.query(
      `CREATE TABLE "class_topic" ("id" BIGSERIAL NOT NULL, "description" character varying NOT NULL, "title" character varying NOT NULL, "averageGrade" integer NOT NULL DEFAULT '0', "averageGradeTime" TIMESTAMP WITH TIME ZONE NOT NULL, "active" boolean NOT NULL DEFAULT true, "closed" boolean NOT NULL DEFAULT false, "archive" boolean NOT NULL DEFAULT false, "deleted" boolean NOT NULL DEFAULT false, "archivedAt" TIMESTAMP WITH TIME ZONE, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "languageId" bigint, "classId" bigint, "topicId" bigint, "coachId" bigint, "imageId" bigint, "publicationTypeId" bigint, CONSTRAINT "REL_abcafb3acacf04ddc354bf33ce" UNIQUE ("publicationTypeId"), CONSTRAINT "PK_5fea0b311ab7a534bf6449a9dde" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_efe951ca90c8ad9a418eaec1ef" ON "class_topic" ("organizationId", "classId") WHERE deleted = false`,
    );
    await queryRunner.query(
      `CREATE TABLE "statistic" ("id" BIGSERIAL NOT NULL, "wordWritten" integer NOT NULL, "skillImprovedPercentage" integer NOT NULL, "timeSpentStudying" integer NOT NULL, "numberAssignments" integer NOT NULL, "numberArticlesPublished" integer NOT NULL, "feedbackRevisedPercentage" integer NOT NULL, "averageGrade" integer NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "studentId" bigint, "classTopicId" bigint, CONSTRAINT "PK_e3e6fd496e1988019d8a46749ae" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_be6a7c74cc87df8af48bd7530e" ON "statistic" ("organizationId", "studentId", "createdAt") `,
    );
    await queryRunner.query(
      `CREATE TABLE "rubric_name" ("id" BIGSERIAL NOT NULL, "rubricName" character varying NOT NULL, "order" SERIAL NOT NULL, "languageId" bigint, CONSTRAINT "PK_e03ede5c37965ddd1e1c685c36f" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_479613b0d90fc5657c5090ad9e" ON "rubric_name" ("languageId", "rubricName") `,
    );
    await queryRunner.query(
      `CREATE TABLE "rubric_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "totalGrade" boolean NOT NULL DEFAULT false, "rubricType" character varying NOT NULL, "order" SERIAL NOT NULL, "organizationId" bigint, "languageId" bigint, "rubricNameId" bigint, CONSTRAINT "REL_10bb124b1f04cc39ea85399603" UNIQUE ("organizationId"), CONSTRAINT "REL_bc6e8cc16b10ff4c182073629f" UNIQUE ("rubricNameId"), CONSTRAINT "PK_dceb56b3cdbdf523629d48977d9" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_389967e4cd56e9e9bf4f8b9670" ON "rubric_type" ("languageId", "rubricType") `,
    );
    await queryRunner.query(
      `CREATE TABLE "statistic_rubric" ("id" BIGSERIAL NOT NULL, "averageFloat" double precision NOT NULL, "lastGrade" double precision NOT NULL, "organizationId" bigint, "statisticId" bigint, "rubricTypeId" bigint, CONSTRAINT "PK_d988ec73a958793fc165b74480b" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_f108f25bf401466a4517bb66dc" ON "statistic_rubric" ("organizationId", "statisticId", "rubricTypeId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "statistic_trend_item" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "statisticTrendItem" character varying NOT NULL, "numberRollingPeriod" integer NOT NULL, "numberRollingPeriodDefinition" character varying NOT NULL, "dateType" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "organizationId" bigint, "studentId" bigint, CONSTRAINT "PK_4867cc26d6f12cadb5992ac81a7" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_046adf1c68b2ff7125130248b0" ON "statistic_trend_item" ("organizationId", "createdAt") `,
    );
    await queryRunner.query(
      `CREATE TABLE "payment_processor" ("id" BIGSERIAL NOT NULL, "paymentProcessorName" character varying NOT NULL, "organizationId" bigint, CONSTRAINT "PK_d8c6027bd643a2199546141f318" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "user_payment" ("id" BIGSERIAL NOT NULL, "paymentUSD" double precision NOT NULL, "paymentDate" TIMESTAMP WITH TIME ZONE NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "userId" bigint, "paymentProcessorId" bigint, CONSTRAINT "PK_57db108902981ff1f5fcc2f2336" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "statistic_trend" ("id" BIGSERIAL NOT NULL, "intValue" integer NOT NULL, "floatValue" double precision NOT NULL, "percentage" double precision NOT NULL, "trendDate" TIMESTAMP WITH TIME ZONE NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "organizationId" bigint, "userId" bigint, "statisticTrendItemId" bigint, CONSTRAINT "PK_03d400b6c569f9a6c66ef84e5fc" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_141b99a0495ba278f9e8ec2c48" ON "statistic_trend" ("organizationId", "userId", "createdAt") `,
    );
    await queryRunner.query(
      `CREATE TABLE "promo_code" ("id" BIGSERIAL NOT NULL, "promoCode" character varying NOT NULL, "discountValue" double precision, "discountPercentage" integer, "organizationId" bigint, CONSTRAINT "CHK_e72a1c530258e7f0b89547c5f7" CHECK (("discountValue" IS NOT NULL AND "discountPercentage" IS NULL) OR ("discountValue" IS NULL AND "discountPercentage" IS NOT NULL)), CONSTRAINT "PK_ded0af550884c7ab3e345e76d73" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "event_action_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "action" character varying NOT NULL, "languageId" bigint, CONSTRAINT "UQ_b50f1124ae8ac31c8c4d71af1b7" UNIQUE ("action"), CONSTRAINT "PK_26fc7ac49386516cd4a7bcc89d2" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_324f721da68dd058f416d7ba3c" ON "event_action_type" ("languageId", "action") `,
    );
    await queryRunner.query(
      `CREATE TABLE "event_record_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "tableType" character varying NOT NULL, "eventActionTypeId" bigint, CONSTRAINT "PK_be8382551e03f8cfe1d2352941d" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_3ead0f86ddf7ad5a5b68c6bb3a" ON "event_record_type" ("tableType", "eventActionTypeId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "event" ("id" BIGSERIAL NOT NULL, "processed" boolean NOT NULL DEFAULT false, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "eventRecordTypeId" bigint, CONSTRAINT "REL_4db6d1ac45a58cb20e01ea9699" UNIQUE ("organizationId"), CONSTRAINT "REL_08799bd54dc1aeff21cef17605" UNIQUE ("eventRecordTypeId"), CONSTRAINT "PK_30c2f3bbaf6d34a55f8ae6e4614" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "document_link_id_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "documentLinkIdTypeId" character varying NOT NULL, "languageId" bigint, CONSTRAINT "UQ_15bf2cf99cc92debdd4e1705a0f" UNIQUE ("documentLinkIdTypeId"), CONSTRAINT "PK_061e4492bd661f807fb06a0eb17" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_4601090810d5c874c2a789f103" ON "document_link_id_type" ("languageId", "documentLinkIdTypeId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "document_link" ("id" BIGSERIAL NOT NULL, "title" character varying, "order" SERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "documentId" bigint, "documentLinkIdTypeId" bigint, "ownerId" bigint, CONSTRAINT "PK_11a03710e8ed95257c3278518f8" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_59363dbb6a06ea9569735776a8" ON "document_link" ("documentId", "documentLinkIdTypeId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "knowledge_point_classification" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "knowledgePointClassificationName" character varying NOT NULL, "order" SERIAL NOT NULL, "languageId" bigint, CONSTRAINT "UQ_b220ee641e4167ee0e215788a74" UNIQUE ("knowledgePointClassificationName"), CONSTRAINT "PK_9b92ee6e3d53ae0e9edf4374905" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_0aa525de150267f7e9ab798f31" ON "knowledge_point_classification" ("languageId", "knowledgePointClassificationName") `,
    );
    await queryRunner.query(
      `CREATE TABLE "knowledge_point" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "knowledgePointName" character varying NOT NULL, "languageId" bigint, "knowledgePointClassificationId" bigint, CONSTRAINT "REL_e9626da1c9c54dfd20e8a26170" UNIQUE ("knowledgePointClassificationId"), CONSTRAINT "PK_cf493839064f3790c82e5644d95" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_348679ca591c46766f2771f0fd" ON "knowledge_point" ("languageId", "knowledgePointClassificationId", "knowledgePointName") `,
    );
    await queryRunner.query(
      `CREATE TABLE "color_band" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "color" character varying NOT NULL, "from" integer NOT NULL, "to" integer NOT NULL, "number" integer NOT NULL, CONSTRAINT "PK_b73e9881a76b82e52c01b602b3d" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_5249fcdfa273f89551a4be02e9" ON "color_band" ("from", "to", "number") `,
    );
    await queryRunner.query(
      `INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        'letterly-local',
        'public',
        'matrix',
        'GENERATED_COLUMN',
        'week',
        'CASE WHEN "createdAt" IS NOT NULL THEN EXTRACT(WEEK FROM "createdAt") ELSE NULL END',
      ],
    );
    await queryRunner.query(
      `CREATE TABLE "matrix" ("id" BIGSERIAL NOT NULL, "week" integer GENERATED ALWAYS AS (CASE WHEN "createdAt" IS NOT NULL THEN EXTRACT(WEEK FROM "createdAt") ELSE NULL END) STORED, "percentage" integer NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "studentId" bigint, "knowledgePointId" bigint, "colorBandId" bigint, CONSTRAINT "PK_2285b10a630de03f95a9c727a33" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_f28adcd1aaa70dadde16992b51" ON "matrix" ("organizationId", "studentId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "email_template" ("id" BIGSERIAL NOT NULL, "subject" character varying NOT NULL, "text" character varying NOT NULL, "purposeDescription" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "languageId" bigint, CONSTRAINT "PK_c90815fd4ca9119f19462207710" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_3d6bc0a6dcb6263a148907dd64" ON "email_template" ("organizationId", "subject") `,
    );
    await queryRunner.query(
      `CREATE TABLE "email_status" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "emailStatus" character varying NOT NULL, "textColor" character varying NOT NULL, "boxColor" character varying NOT NULL, "languageId" bigint, CONSTRAINT "PK_dcc5bc9a22211af5c30732ecf02" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_336bcfe5cb9745453915749982" ON "email_status" ("languageId", "emailStatus") `,
    );
    await queryRunner.query(
      `CREATE TABLE "email" ("id" BIGSERIAL NOT NULL, "processed" boolean NOT NULL DEFAULT false, "processing" TIMESTAMP WITH TIME ZONE NOT NULL, "distributionString" character varying NOT NULL, "notificationString" character varying, "acknowledged" boolean NOT NULL DEFAULT false, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "languageId" bigint, "userId" bigint, "createdByUserId" bigint, "emailTemplateId" bigint, "eventId" bigint, "emailStatusId" bigint, CONSTRAINT "REL_5058309ae7a11dfd57c64804c2" UNIQUE ("organizationId"), CONSTRAINT "REL_037184e7ed8e0aee4d2e4269ab" UNIQUE ("emailTemplateId"), CONSTRAINT "REL_a7a01365a9a504c4ec3ef23cc7" UNIQUE ("eventId"), CONSTRAINT "REL_bb3de01d0985127f222d9f84fa" UNIQUE ("emailStatusId"), CONSTRAINT "PK_1e7ed8734ee054ef18002e29b1c" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "document_link_status_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "documentLinkStatusType" character varying NOT NULL, "languageId" bigint, CONSTRAINT "UQ_294e9fa5b8fb2e17291bcffe2d4" UNIQUE ("documentLinkStatusType"), CONSTRAINT "PK_7db0b41edf44a0bfb59b3d72f65" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_5011a8bfe2484ae4ece01d1e28" ON "document_link_status_type" ("languageId", "documentLinkStatusType") `,
    );
    await queryRunner.query(
      `CREATE TABLE "course" ("id" BIGSERIAL NOT NULL, "courseName" character varying NOT NULL, "tutoringSubjects" boolean NOT NULL DEFAULT false, "costUSD" double precision NOT NULL, "subscription" boolean NOT NULL, "subscriptionFrom" TIMESTAMP WITH TIME ZONE NOT NULL, "subscriptionTo" TIMESTAMP WITH TIME ZONE NOT NULL, "order" SERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "languageId" bigint, CONSTRAINT "REL_185bdae02bd62d9d4da3273c3b" UNIQUE ("organizationId"), CONSTRAINT "PK_bf95180dd756fd204fb01ce4916" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_a51415b79a821a272b293556ea" ON "course" ("organizationId", "languageId", "courseName") `,
    );
    await queryRunner.query(
      `CREATE TABLE "tutoring_subject" ("id" BIGSERIAL NOT NULL, "costUSD" double precision NOT NULL, "subscription" boolean NOT NULL, "subscriptionFrom" TIMESTAMP WITH TIME ZONE NOT NULL, "subscriptionTo" TIMESTAMP WITH TIME ZONE NOT NULL, "tutoringSubjectName" character varying NOT NULL, "order" SERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "courseId" bigint, "languageId" bigint, CONSTRAINT "PK_51e47256a88aca2990dfa13cc54" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "user_course" ("id" BIGSERIAL NOT NULL, "baseCostUSD" double precision NOT NULL, "costChargedUSD" double precision NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "userId" bigint, "courseId" bigint, "tutoringSubjectId" bigint, "promoCodeId" bigint, "userPaymentId" bigint, CONSTRAINT "REL_63b2ec4f34c89d4b1219f85a80" UNIQUE ("userId"), CONSTRAINT "PK_10687f04aeb9fbcb6a6c744ef73" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "document_link_status" ("id" BIGSERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "documentId" bigint, "userId" bigint, "documentLinkStatusTypeId" bigint, CONSTRAINT "REL_31b9249ab5a6ebe611fd72ab90" UNIQUE ("documentId"), CONSTRAINT "REL_9bca3b08bdcbb3d52a7e6ab679" UNIQUE ("userId"), CONSTRAINT "REL_1180857c40d13d1a2dc6a7a7d9" UNIQUE ("documentLinkStatusTypeId"), CONSTRAINT "PK_acd7bc64e65f698b686a3e927f6" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_0a01aba06b8c49f1fb656882c1" ON "document_link_status" ("documentId", "documentLinkStatusTypeId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "file_extension" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "fileExtension" character varying NOT NULL, "userTypeId" bigint, "documentTypeId" bigint, CONSTRAINT "PK_b22461cf91af60997851d86ff9c" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_a43315e5d7b61dd82d92df1987" ON "file_extension" ("userTypeId", "fileExtension") `,
    );
    await queryRunner.query(
      `CREATE TABLE "student_class_status_type" ("id" BIGSERIAL NOT NULL, "studentClassStatusType" character varying NOT NULL, "organizationId" bigint, "languageId" bigint, CONSTRAINT "PK_352f9488ade004d8e7e585a9e90" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_2ea6afafa15494610fb971c266" ON "student_class_status_type" ("organizationId", "languageId", "studentClassStatusType") `,
    );
    await queryRunner.query(
      `CREATE TABLE "assignment_progress" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "progress" character varying NOT NULL, "order" SERIAL NOT NULL, "deletedAt" TIMESTAMP, "languageId" bigint, CONSTRAINT "PK_b163978d5f8d291454caa6234db" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_ff192276eec69a2c238af4d188" ON "assignment_progress" ("languageId", "progress") `,
    );
    await queryRunner.query(
      `CREATE TABLE "student_class_status" ("id" BIGSERIAL NOT NULL, "classClosed" boolean NOT NULL DEFAULT false, "averageGrade" integer NOT NULL DEFAULT '0', "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "userId" bigint, "classId" bigint, "classTopicId" bigint, "studentClassStatusTypeId" bigint, "assignmentProgressId" bigint, CONSTRAINT "PK_29eace513e76ca525075835d8ac" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "submission_type_usage_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "submissionTypeUsageName" character varying NOT NULL, "languageId" bigint, CONSTRAINT "UQ_285b56d6b41b3fba9ec8aecb0d1" UNIQUE ("submissionTypeUsageName"), CONSTRAINT "PK_09c17f4e98e4a125dadd4fe9fcb" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_0f8a1a9e0a51ecd904f350bce3" ON "submission_type_usage_type" ("languageId", "submissionTypeUsageName") `,
    );
    await queryRunner.query(
      `CREATE TABLE "submission_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "submissionTypeName" character varying NOT NULL, "round" character varying NOT NULL DEFAULT '1', "submissionTypeUsageTypeId" bigint, "languageId" bigint, CONSTRAINT "REL_ed30db234cc02235a10dc23ba5" UNIQUE ("submissionTypeUsageTypeId"), CONSTRAINT "PK_3a349aec2ff81de21852be81b43" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_98b15e75a9378ba05f084e4086" ON "submission_type" ("languageId", "submissionTypeUsageTypeId", "submissionTypeName") `,
    );
    await queryRunner.query(
      `CREATE TABLE "bookmark" ("id" BIGSERIAL NOT NULL, "bookmarkName" character varying NOT NULL, "bookmark" character varying NOT NULL, "userId" bigint, "bookmarkFolderId" bigint, CONSTRAINT "PK_b7fbf4a865ba38a590bb9239814" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "bookmark_folder" ("id" BIGSERIAL NOT NULL, "bookmarkFolderName" character varying NOT NULL, "parentId" bigint, "userId" bigint, CONSTRAINT "PK_88d4ca02d2816a6ebccd04a82e3" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_255437809eb0655eb628ec2f96" ON "bookmark_folder" ("userId", "bookmarkFolderName") `,
    );
    await queryRunner.query(
      `CREATE TABLE "submission_timing_definition" ("id" BIGSERIAL NOT NULL, "timingDefinition" character varying NOT NULL, CONSTRAINT "UQ_0d3b25e048d67e8573552d98239" UNIQUE ("timingDefinition"), CONSTRAINT "PK_bde32ae2fa2437d0ae0d2741f26" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "submission_status_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "submissionStatusTypeName" character varying NOT NULL, "color" character varying NOT NULL, "languageId" bigint, CONSTRAINT "PK_d7ef4e4edef5935c793c87f8f3f" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_765be43feddf8bd87956e80281" ON "submission_status_type" ("languageId", "color") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_c56b1eeae2b9ac2cadd2a52292" ON "submission_status_type" ("languageId", "submissionStatusTypeName") `,
    );
    await queryRunner.query(
      `CREATE TABLE "assignment_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "assignmentType" character varying NOT NULL, "requireSubmission" boolean NOT NULL, "order" SERIAL NOT NULL, "languageId" bigint, CONSTRAINT "PK_3f9f2cd835819072054cd187ecb" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_c79dae537bbe64323b7430634a" ON "assignment_type" ("languageId", "assignmentType") `,
    );
    await queryRunner.query(
      `CREATE TABLE "assignment_classification" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "assignmentType" character varying(255) NOT NULL, CONSTRAINT "UQ_1afd361a85411cd8622c7f8f3b8" UNIQUE ("assignmentType"), CONSTRAINT "PK_8ec70c65d6fd58b75f2ed666fa3" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        'letterly-local',
        'public',
        'assignment',
        'GENERATED_COLUMN',
        'createdYear',
        'CASE WHEN "createdAt" IS NOT NULL THEN EXTRACT(YEAR FROM "createdAt") ELSE NULL END',
      ],
    );
    await queryRunner.query(
      `INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        'letterly-local',
        'public',
        'assignment',
        'GENERATED_COLUMN',
        'createdWeek',
        'CASE WHEN "createdAt" IS NOT NULL THEN EXTRACT(WEEK FROM "createdAt") ELSE NULL END',
      ],
    );
    await queryRunner.query(
      `CREATE TABLE "assignment" ("id" BIGSERIAL NOT NULL, "assignmentName" character varying NOT NULL, "assignmentInstructions" character varying NOT NULL, "assignmentDescription" character varying NOT NULL, "lastSave" TIMESTAMP WITH TIME ZONE NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "createdYear" integer GENERATED ALWAYS AS (CASE WHEN "createdAt" IS NOT NULL THEN EXTRACT(YEAR FROM "createdAt") ELSE NULL END) STORED, "createdWeek" integer GENERATED ALWAYS AS (CASE WHEN "createdAt" IS NOT NULL THEN EXTRACT(WEEK FROM "createdAt") ELSE NULL END) STORED, "dueDate" TIMESTAMP WITH TIME ZONE NOT NULL, "maxRounds" integer NOT NULL, "publishingAllowed" boolean NOT NULL DEFAULT true, "turnAroundTime" integer NOT NULL, "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "languageId" bigint, "classTopicId" bigint, "assignmentTypeId" bigint, "assignmentClassificationId" bigint, "pictureId" bigint, "readingDifficultyLevelId" bigint, "rubricNameId" bigint, CONSTRAINT "PK_43c2f5a3859f54cedafb270f37e" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_7f52979125c31332d0b7f7a87c" ON "assignment" ("languageId", "assignmentName", "createdYear", "createdWeek") `,
    );
    await queryRunner.query(
      `INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        'letterly-local',
        'public',
        'submission',
        'GENERATED_COLUMN',
        'submissionYear',
        'CASE WHEN "submissionAt" IS NOT NULL THEN EXTRACT(YEAR FROM "submissionAt" AT TIME ZONE \'UTC\') ELSE NULL END',
      ],
    );
    await queryRunner.query(
      `INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        'letterly-local',
        'public',
        'submission',
        'GENERATED_COLUMN',
        'submissionWeek',
        'CASE WHEN "submissionAt" IS NOT NULL THEN EXTRACT(YEAR FROM "submissionAt" AT TIME ZONE \'UTC\') ELSE NULL END',
      ],
    );
    await queryRunner.query(
      `CREATE TABLE "submission" ("id" BIGSERIAL NOT NULL, "submissionAt" TIMESTAMP WITH TIME ZONE NOT NULL, "submissionYear" integer GENERATED ALWAYS AS (CASE WHEN "submissionAt" IS NOT NULL THEN EXTRACT(YEAR FROM "submissionAt" AT TIME ZONE 'UTC') ELSE NULL END) STORED, "submissionWeek" integer GENERATED ALWAYS AS (CASE WHEN "submissionAt" IS NOT NULL THEN EXTRACT(YEAR FROM "submissionAt" AT TIME ZONE 'UTC') ELSE NULL END) STORED, "feedbackDue" TIMESTAMP WITH TIME ZONE NOT NULL, "closed" boolean NOT NULL DEFAULT false, "plagiarized" boolean NOT NULL DEFAULT false, "plagiarizedDate" TIMESTAMP WITH TIME ZONE NOT NULL, "readyToBePublished" boolean NOT NULL DEFAULT false, "readyToBePublishedNotSet" boolean, "readyToBePublishedAt" TIMESTAMP WITH TIME ZONE, "publishingDenied" boolean, "publishingDeniedAt" TIMESTAMP WITH TIME ZONE, "published" boolean NOT NULL DEFAULT false, "publishedAt" TIMESTAMP WITH TIME ZONE, "notPublished" boolean, "notPublishedAt" TIMESTAMP WITH TIME ZONE, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "assignmentId" bigint, "studentId" bigint, "submissionTypeId" bigint, "submissionStatusTypeId" bigint, "beingProcessedId" bigint, CONSTRAINT "PK_7faa571d0e4a7076e85890c9bd0" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_06e0e7d44114baddc0b442ae77" ON "submission" ("organizationId", "assignmentId", "studentId", "submissionTypeId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "prompt_type" ("id" BIGSERIAL NOT NULL, "promptType" character varying NOT NULL, "order" SERIAL NOT NULL, CONSTRAINT "UQ_82a576a1bd7a005dc95feea97fb" UNIQUE ("promptType"), CONSTRAINT "PK_42146317ddac10f04c59e4a48e5" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "prompt" ("id" BIGSERIAL NOT NULL, "prompt" character varying NOT NULL, "order" SERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "promptTypeId" bigint, CONSTRAINT "UQ_39c687749d4bd97d75718b4d3e7" UNIQUE ("prompt"), CONSTRAINT "UQ_0af19afd2408758cd3b11349cb2" UNIQUE ("promptTypeId"), CONSTRAINT "REL_0af19afd2408758cd3b11349cb" UNIQUE ("promptTypeId"), CONSTRAINT "PK_d8e3aa07a95560a445ad50fb931" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "knowledge_point_owner" ("id" BIGSERIAL NOT NULL, "order" SERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "knowledgePointId" bigint, "assignmentId" bigint, "classTopicId" bigint, "assignmentClassificationId" bigint, CONSTRAINT "REL_5bfa128098cb8a4378df85bed7" UNIQUE ("knowledgePointId"), CONSTRAINT "REL_639a2280a06e3cc4f10fdc8339" UNIQUE ("assignmentId"), CONSTRAINT "REL_7ed7f197bf17f0f9fbc42472db" UNIQUE ("classTopicId"), CONSTRAINT "REL_383987673bf1639872ac9fb460" UNIQUE ("assignmentClassificationId"), CONSTRAINT "PK_bc5ef536ddf2b1f01fd86d1933f" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_5bfa128098cb8a4378df85bed7" ON "knowledge_point_owner" ("knowledgePointId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "feedback_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "feedbackType" character varying NOT NULL, "languageId" bigint, CONSTRAINT "UQ_0c7648db0d6030823533a35fd78" UNIQUE ("feedbackType"), CONSTRAINT "PK_666ea5753858015fd5c424444e9" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "feedback_knowledge_point" ("id" BIGSERIAL NOT NULL, "aiGenerated" boolean NOT NULL DEFAULT false, "feedback" character varying NOT NULL, "sequenceOfText" character varying NOT NULL, "paragraphNumber" integer NOT NULL, "grade" integer NOT NULL, "assignmentId" bigint, "knowledgePointId" bigint, "submissionId" bigint, "feedbackTypeId" bigint, CONSTRAINT "CHK_2ff14d4dae8f1f61c18b53c117" CHECK ("grade" >= 0 AND "grade" <= 10), CONSTRAINT "PK_121df66aa0518b1a066e0d26b22" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_314847e7948a42b838f04bf7ea" ON "feedback_knowledge_point" ("submissionId", "knowledgePointId", "aiGenerated") `,
    );
    await queryRunner.query(
      `CREATE TABLE "feedback_grade" ("id" BIGSERIAL NOT NULL, "grade" integer NOT NULL, "order" SERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "organizationId" bigint, "rubricTypeId" bigint, "submissionId" bigint, CONSTRAINT "CHK_88f897fb291a904b1ee0aca014" CHECK ("grade" >= 0 AND "grade" <= 10), CONSTRAINT "PK_0b44b5df7bb0f391fdc93672c87" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_d37bf95c31d666c978212c917a" ON "feedback_grade" ("rubricTypeId", "submissionId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "assignment_overall_status_type" ("id" BIGSERIAL NOT NULL, "assignmentOverallStatus" character varying NOT NULL, "color" character varying NOT NULL, "displayText" character varying NOT NULL, "order" SERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "languageId" bigint, CONSTRAINT "UQ_c30f9408e4dd985f38ae7c5638d" UNIQUE ("color"), CONSTRAINT "UQ_b1074b74959383d9359f13f5ecc" UNIQUE ("displayText"), CONSTRAINT "PK_aaadfda68c7b0f7eeb580ba5584" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_2b9f8c41ff812a276f4031bcba" ON "assignment_overall_status_type" ("languageId", "assignmentOverallStatus") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_ca1d28e7094e132f26de092865" ON "assignment_overall_status_type" ("languageId", "order") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_7017035799fd04f77e0321e60e" ON "assignment_overall_status_type" ("languageId", "displayText") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_968678362d3f62e5eedc0da8d6" ON "assignment_overall_status_type" ("languageId", "color") `,
    );
    await queryRunner.query(
      `CREATE TABLE "assignment_status" ("id" BIGSERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "userId" bigint, "assignmentId" bigint, "assignmentOverallStatusTypeId" bigint, "submissionStatusTypeId" bigint, CONSTRAINT "PK_37e32c32db92dd45f7fed0621e2" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_2b8b768c44288b2a64abebcb9f" ON "assignment_status" ("userId", "assignmentId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "organization_category" ADD CONSTRAINT "FK_e13642e249bea661cf73f6bab86" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_bucket" ADD CONSTRAINT "FK_8c9a1c9daf73d76569e55ba3626" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "reading_difficulty_level" ADD CONSTRAINT "FK_b9bbf137eec4968cc7569edba9e" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_access_permission" ADD CONSTRAINT "FK_4936e3015dfeef76ec633ffecc7" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_type" ADD CONSTRAINT "FK_388cf8bd5f791db456f660bf6bf" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document" ADD CONSTRAINT "FK_dfcea06c9f090a968a8076dccb5" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document" ADD CONSTRAINT "FK_fcf7475212483c929a072c6da29" FOREIGN KEY ("documentBucketId") REFERENCES "document_bucket"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document" ADD CONSTRAINT "FK_9703ef59358ea636db5dea32ea8" FOREIGN KEY ("documentTypeId") REFERENCES "document_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document" ADD CONSTRAINT "FK_b77a9b05873ffe09fc998a2dfe1" FOREIGN KEY ("pictureId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document" ADD CONSTRAINT "FK_189ef079feb349f54b0744d612b" FOREIGN KEY ("readingDifficultyLevelId") REFERENCES "reading_difficulty_level"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document" ADD CONSTRAINT "FK_a73f1d8ab01e270eff2d1170725" FOREIGN KEY ("documentAccessPermissionId") REFERENCES "document_access_permission"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "configuration" ADD CONSTRAINT "FK_0ebea625b9c070a9156d14964ad" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_type" ADD CONSTRAINT "FK_eba370044218fe4144d96997654" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_type" ADD CONSTRAINT "FK_219841517bd1fba10d965c0f51d" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "FK_1da7a9c3c5d1389a87df31e387e" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "FK_fc0768fc357dd768cdd9a2576b4" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "FK_16dd1ed9745ef21a557894468a4" FOREIGN KEY ("classTypeId") REFERENCES "class_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "FK_8048e1e5fbd64f8c526e6fc6486" FOREIGN KEY ("largePictureId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "FK_de6d6403319e169b45ca2a68999" FOREIGN KEY ("smallPictureId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "FK_ff52bc34d294ecb9b46fa5f7db5" FOREIGN KEY ("iconPictureId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" ADD CONSTRAINT "FK_75757c334eb0c54effd1ee90e5e" FOREIGN KEY ("organizationCategoryId") REFERENCES "organization_category"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" ADD CONSTRAINT "FK_8caca2b07d288e145b392aa9a92" FOREIGN KEY ("logoId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" ADD CONSTRAINT "FK_6798fee5fdef78e8110269f419c" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "country" ADD CONSTRAINT "FK_578f260ceb6e8a4a33268d442eb" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "postal_code" ADD CONSTRAINT "FK_0d8d110b9a4448d38c2fa7f5148" FOREIGN KEY ("stateProvinceId") REFERENCES "state_province"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "state_province" ADD CONSTRAINT "FK_57d25d99b573b7ca42309fefe39" FOREIGN KEY ("countryId") REFERENCES "country"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "city" ADD CONSTRAINT "FK_d0c8db87e454181f3a483ba733d" FOREIGN KEY ("stateProvinceId") REFERENCES "state_province"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_dfda472c0af7812401e592b6a61" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_29f29dffce2845a1abc901d4e85" FOREIGN KEY ("userTypeId") REFERENCES "user_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_beb5846554bec348f6baf449e83" FOREIGN KEY ("cityId") REFERENCES "city"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_4aaf6d02199282eb8d3931bff31" FOREIGN KEY ("countryId") REFERENCES "country"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_aa764c387a599e8e8ea3e8473ae" FOREIGN KEY ("stateProvinceId") REFERENCES "state_province"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_c1274bf5412b430a3e0d1d63e46" FOREIGN KEY ("postalCodeId") REFERENCES "postal_code"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_54c61b5f3ea0e8d6d6cec77d301" FOREIGN KEY ("billingCityId") REFERENCES "city"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_ad23659763505a4a7ce68c248bd" FOREIGN KEY ("billingCountryId") REFERENCES "country"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_f288b0a58105537a81f3c12ea76" FOREIGN KEY ("billingStateProvinceId") REFERENCES "state_province"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_24c5c1d9182b4016cb336be2566" FOREIGN KEY ("billingPostalCodeId") REFERENCES "postal_code"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_4bc7108e6674f725e56757f67da" FOREIGN KEY ("userEmailId") REFERENCES "user_email"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_938c49963d93873cdec6ae0c993" FOREIGN KEY ("userPhoneId") REFERENCES "user_phone"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_74127d4bb190bdc1d6ef2b2eb3b" FOREIGN KEY ("groupNumberId") REFERENCES "group_number"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_8cc6e3cbb6504191ec41c6ae1c4" FOREIGN KEY ("bioPictureId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_2435ebc0be27a3e9f42ed24dc9d" FOREIGN KEY ("userLinkStatusTypeId") REFERENCES "user_link_status"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_c3479ace8ff00bcf6e80b98f342" FOREIGN KEY ("primaryContactUserId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_onboarding" ADD CONSTRAINT "FK_29e7da6f0a940604a3c959cb25a" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_link_type" ADD CONSTRAINT "FK_06475b5a159c2b775952e18d41a" FOREIGN KEY ("relationshipTypeId") REFERENCES "user_relationship_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_link" ADD CONSTRAINT "FK_7472330f0552eccc339cc7ed49b" FOREIGN KEY ("fromId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_link" ADD CONSTRAINT "FK_f741c5ab3cd90afc2f7aab1de46" FOREIGN KEY ("toId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_link" ADD CONSTRAINT "FK_ce2c061885b73f5fbd2a28ebd6f" FOREIGN KEY ("userLinkTypeId") REFERENCES "user_link_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_link" ADD CONSTRAINT "FK_3731311e83aadd8a9cd55a3afbb" FOREIGN KEY ("userLinkObjectTypeId") REFERENCES "user_link_object_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_link" ADD CONSTRAINT "FK_5c00febfe75122b982a85bb22b0" FOREIGN KEY ("userLinkStatusId") REFERENCES "user_link_status"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_note" ADD CONSTRAINT "FK_236dbd155cee61376a015913576" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_note" ADD CONSTRAINT "FK_f15040ab24b830e452c10d34eb6" FOREIGN KEY ("authorIdId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "service_provider" ADD CONSTRAINT "FK_1c1024e551479573d29dd46843d" FOREIGN KEY ("userTypeId") REFERENCES "user_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "service_provider_user" ADD CONSTRAINT "FK_b388200af755e16e3269a5f7085" FOREIGN KEY ("serviceProviderId") REFERENCES "service_provider"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "service_provider_user" ADD CONSTRAINT "FK_329687c773ddf37abaa0fc257f8" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "attribute_data_type" ADD CONSTRAINT "FK_2a7c5818ea67683cbb0faf3c641" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "attribute" ADD CONSTRAINT "FK_d894a287c6868a147a9d43902d0" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "attribute" ADD CONSTRAINT "FK_cdf69b1625a0672389402099292" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "attribute" ADD CONSTRAINT "FK_3f7ae1b44047cee60f087c629ca" FOREIGN KEY ("attributeDataTypeId") REFERENCES "attribute_data_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_attribute" ADD CONSTRAINT "FK_de5318c56d868e036080be3d560" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_attribute" ADD CONSTRAINT "FK_23a1f0a98f61e8b2428984b0dcf" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_attribute" ADD CONSTRAINT "FK_bf5961fa75b9b8e9ae675591701" FOREIGN KEY ("attributeId") REFERENCES "attribute"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_educational_background" ADD CONSTRAINT "FK_b48f089026b4364b2423d3dbee0" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "topic" ADD CONSTRAINT "FK_aa5f098e0104beb1cb72d7ed02d" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "topic" ADD CONSTRAINT "FK_459845a3b6bb149b5070720d588" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "publication_type" ADD CONSTRAINT "FK_0993223210bfa0792b1adb27ec4" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" ADD CONSTRAINT "FK_64d19d00d5fba444191a0c1cfc3" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" ADD CONSTRAINT "FK_3de374daa160ece05646a6700ea" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" ADD CONSTRAINT "FK_56faf82891c4df2b24563d662c6" FOREIGN KEY ("classId") REFERENCES "class"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" ADD CONSTRAINT "FK_d3fca73615e2a23b391bda6f6b0" FOREIGN KEY ("topicId") REFERENCES "topic"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" ADD CONSTRAINT "FK_ec60f32bc1127104c3432f5bae4" FOREIGN KEY ("coachId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" ADD CONSTRAINT "FK_780a475b79fbb18a3f713a0f0fc" FOREIGN KEY ("imageId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" ADD CONSTRAINT "FK_abcafb3acacf04ddc354bf33ce0" FOREIGN KEY ("publicationTypeId") REFERENCES "publication_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic" ADD CONSTRAINT "FK_5a42efee803855a323b3977d7d6" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic" ADD CONSTRAINT "FK_d74d6f77ba4bcfa14579db38e6a" FOREIGN KEY ("studentId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic" ADD CONSTRAINT "FK_c851e89322723bee77c5c49766b" FOREIGN KEY ("classTopicId") REFERENCES "class_topic"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_name" ADD CONSTRAINT "FK_ddd15fa351b504fde0974a8594e" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" ADD CONSTRAINT "FK_10bb124b1f04cc39ea853996030" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" ADD CONSTRAINT "FK_47ec5a2152ccb0a9dfac01c09c7" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" ADD CONSTRAINT "FK_bc6e8cc16b10ff4c182073629fc" FOREIGN KEY ("rubricNameId") REFERENCES "rubric_name"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_rubric" ADD CONSTRAINT "FK_cf3b9b2098737635869aff3e85f" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_rubric" ADD CONSTRAINT "FK_7f3e181432f36ef66309cf7bedf" FOREIGN KEY ("statisticId") REFERENCES "statistic"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_rubric" ADD CONSTRAINT "FK_74d107f7db69e8ef947c855c3bb" FOREIGN KEY ("rubricTypeId") REFERENCES "rubric_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_trend_item" ADD CONSTRAINT "FK_2ed1537c49c4b21189a0d408f9f" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_trend_item" ADD CONSTRAINT "FK_4b15adccadf1a660cdabebe1c60" FOREIGN KEY ("studentId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "payment_processor" ADD CONSTRAINT "FK_53d046809a5432707bfaa7f666a" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_payment" ADD CONSTRAINT "FK_9a70c56afa711c69a105c73de1a" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_payment" ADD CONSTRAINT "FK_4095977f7b14bb905fd2f37823a" FOREIGN KEY ("paymentProcessorId") REFERENCES "payment_processor"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_trend" ADD CONSTRAINT "FK_d37a61d15fddda25a899d9c770b" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_trend" ADD CONSTRAINT "FK_e1f3d28c516ac8b0e0d3b069879" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_trend" ADD CONSTRAINT "FK_6b061e1bd6a55618baed831bbc5" FOREIGN KEY ("statisticTrendItemId") REFERENCES "statistic_trend_item"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "promo_code" ADD CONSTRAINT "FK_e06607df9c640cb03d035edee50" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "event_action_type" ADD CONSTRAINT "FK_321f751fc14a641693e3f90a598" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "event_record_type" ADD CONSTRAINT "FK_3fd7c2021346bdc836e558f2386" FOREIGN KEY ("eventActionTypeId") REFERENCES "event_action_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "event" ADD CONSTRAINT "FK_4db6d1ac45a58cb20e01ea9699c" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "event" ADD CONSTRAINT "FK_08799bd54dc1aeff21cef17605e" FOREIGN KEY ("eventRecordTypeId") REFERENCES "event_record_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_id_type" ADD CONSTRAINT "FK_208e00fd5044d293b6b1c129daa" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link" ADD CONSTRAINT "FK_db2b6843cf6bb119a534d5a7cef" FOREIGN KEY ("documentId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link" ADD CONSTRAINT "FK_a49bc78426ac7f2e266b20ab92d" FOREIGN KEY ("documentLinkIdTypeId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link" ADD CONSTRAINT "FK_0f5aa7e1a56513390f800a57f9e" FOREIGN KEY ("ownerId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_classification" ADD CONSTRAINT "FK_57d1eda2f8ffb9c53974e86bcf8" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point" ADD CONSTRAINT "FK_dc8ba97b8cf6e609072723c9e4c" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point" ADD CONSTRAINT "FK_e9626da1c9c54dfd20e8a261700" FOREIGN KEY ("knowledgePointClassificationId") REFERENCES "knowledge_point_classification"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "matrix" ADD CONSTRAINT "FK_14137655ffa8557af5819c22aa5" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "matrix" ADD CONSTRAINT "FK_0a9154b616187ec780fe088d8d6" FOREIGN KEY ("studentId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "matrix" ADD CONSTRAINT "FK_15e2292a6e6245f1a17594bcc9b" FOREIGN KEY ("knowledgePointId") REFERENCES "knowledge_point"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "matrix" ADD CONSTRAINT "FK_d64c489df67db7872946c7dd990" FOREIGN KEY ("colorBandId") REFERENCES "color_band"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "email_template" ADD CONSTRAINT "FK_c160fe6234675fac031aa3e7c50" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "email_template" ADD CONSTRAINT "FK_ad65390d58441d34f1501e44852" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "email_status" ADD CONSTRAINT "FK_b46a1885f01df51a7711104f861" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" ADD CONSTRAINT "FK_5058309ae7a11dfd57c64804c27" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" ADD CONSTRAINT "FK_679f64b19eeeb04d793e42433d1" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" ADD CONSTRAINT "FK_13e97b4a1d6074fd75ea1bb844e" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" ADD CONSTRAINT "FK_28fe8250d9bb31582a6fe0c6100" FOREIGN KEY ("createdByUserId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" ADD CONSTRAINT "FK_037184e7ed8e0aee4d2e4269ab2" FOREIGN KEY ("emailTemplateId") REFERENCES "email_template"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" ADD CONSTRAINT "FK_a7a01365a9a504c4ec3ef23cc74" FOREIGN KEY ("eventId") REFERENCES "event"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" ADD CONSTRAINT "FK_bb3de01d0985127f222d9f84fae" FOREIGN KEY ("emailStatusId") REFERENCES "email_status"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status_type" ADD CONSTRAINT "FK_f77d800a20e513487ac39244883" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "course" ADD CONSTRAINT "FK_185bdae02bd62d9d4da3273c3b9" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "course" ADD CONSTRAINT "FK_1ab5f4c6750ce731af1ef60f526" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "tutoring_subject" ADD CONSTRAINT "FK_9e254f91dd2a516589e915aa5fd" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "tutoring_subject" ADD CONSTRAINT "FK_d2269640e45059521fed6e24f8b" FOREIGN KEY ("courseId") REFERENCES "course"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "tutoring_subject" ADD CONSTRAINT "FK_6c101137339214b0511c6be152b" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_course" ADD CONSTRAINT "FK_063a54c5b7b29435e7a245744e5" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_course" ADD CONSTRAINT "FK_63b2ec4f34c89d4b1219f85a806" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_course" ADD CONSTRAINT "FK_67a940b1d7b3cc2f0e99ab6d23b" FOREIGN KEY ("courseId") REFERENCES "course"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_course" ADD CONSTRAINT "FK_d4cd2f7c65c09c55895c469dbb4" FOREIGN KEY ("tutoringSubjectId") REFERENCES "tutoring_subject"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_course" ADD CONSTRAINT "FK_f8eb97e0674d95bb512f32c9663" FOREIGN KEY ("promoCodeId") REFERENCES "promo_code"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_course" ADD CONSTRAINT "FK_5bcf5b21bd81fed7fce081d2514" FOREIGN KEY ("userPaymentId") REFERENCES "user_payment"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" ADD CONSTRAINT "FK_31b9249ab5a6ebe611fd72ab903" FOREIGN KEY ("documentId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" ADD CONSTRAINT "FK_9bca3b08bdcbb3d52a7e6ab6794" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" ADD CONSTRAINT "FK_1180857c40d13d1a2dc6a7a7d91" FOREIGN KEY ("documentLinkStatusTypeId") REFERENCES "document_link_status_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "file_extension" ADD CONSTRAINT "FK_653827bfbe890be3af8bd57afa2" FOREIGN KEY ("userTypeId") REFERENCES "user_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "file_extension" ADD CONSTRAINT "FK_bc09ec62d7a98223bf81dfb3a11" FOREIGN KEY ("documentTypeId") REFERENCES "document_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "student_class_status_type" ADD CONSTRAINT "FK_ffe3cba399a921a6b40116596ef" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "student_class_status_type" ADD CONSTRAINT "FK_5b37ecbc4dc0a067982f6e9434e" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_progress" ADD CONSTRAINT "FK_dbb372c709fe0146dfa0fd4a97d" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "student_class_status" ADD CONSTRAINT "FK_1cbd95e11f1bbcdb6da19f815c0" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "student_class_status" ADD CONSTRAINT "FK_e0e47aa1369681db0c6ea1fbf0f" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "student_class_status" ADD CONSTRAINT "FK_edb431db6d636d73e84f1e7e08a" FOREIGN KEY ("classId") REFERENCES "class"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "student_class_status" ADD CONSTRAINT "FK_d6b15f76a08e962ef476fa599a5" FOREIGN KEY ("classTopicId") REFERENCES "class_topic"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "student_class_status" ADD CONSTRAINT "FK_4b3dd3b9e68c21a2ebb707bb74d" FOREIGN KEY ("studentClassStatusTypeId") REFERENCES "student_class_status_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "student_class_status" ADD CONSTRAINT "FK_31b95445dfe10b4f6daf4affa3e" FOREIGN KEY ("assignmentProgressId") REFERENCES "assignment_progress"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_type_usage_type" ADD CONSTRAINT "FK_ddc3d7f4bddda0b4b37d162b89a" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_type" ADD CONSTRAINT "FK_ed30db234cc02235a10dc23ba54" FOREIGN KEY ("submissionTypeUsageTypeId") REFERENCES "submission_type_usage_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_type" ADD CONSTRAINT "FK_e6235558b4e46bbda184e8bff81" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookmark" ADD CONSTRAINT "FK_e389fc192c59bdce0847ef9ef8b" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookmark" ADD CONSTRAINT "FK_6cec428f7dea13127ecb1d4dedc" FOREIGN KEY ("bookmarkFolderId") REFERENCES "bookmark_folder"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookmark_folder" ADD CONSTRAINT "FK_71f8a88ae423e8f5f0c7d8a151e" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookmark_folder" ADD CONSTRAINT "FK_68dc515eaac5727dfa7e45f3a6a" FOREIGN KEY ("parentId") REFERENCES "bookmark_folder"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_status_type" ADD CONSTRAINT "FK_6a00c9d47f9ce38848943990f99" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_type" ADD CONSTRAINT "FK_a901ac3cabfd5f5a60d359a4c35" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD CONSTRAINT "FK_c8d77ae1e2cfb647f2a0b1de3b3" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD CONSTRAINT "FK_2030a9a9d281e7dca96af8f2597" FOREIGN KEY ("classTopicId") REFERENCES "class_topic"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD CONSTRAINT "FK_c0c7d988cace7dfea4febaae0b1" FOREIGN KEY ("assignmentTypeId") REFERENCES "assignment_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD CONSTRAINT "FK_bce3c8ceab6b9d36cf00d52fc1c" FOREIGN KEY ("assignmentClassificationId") REFERENCES "assignment_classification"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD CONSTRAINT "FK_55cf0cef71637c070b1aca4f7e2" FOREIGN KEY ("pictureId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD CONSTRAINT "FK_a456fa5522e96c62ce489643c88" FOREIGN KEY ("readingDifficultyLevelId") REFERENCES "reading_difficulty_level"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD CONSTRAINT "FK_5dacaf53959ff43e037aef25936" FOREIGN KEY ("rubricNameId") REFERENCES "reading_difficulty_level"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission" ADD CONSTRAINT "FK_d636160b65a7e8c4e1cf89a9b04" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission" ADD CONSTRAINT "FK_ef99745f278ca701c5efe5d8ddd" FOREIGN KEY ("assignmentId") REFERENCES "assignment"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission" ADD CONSTRAINT "FK_a174d175dc504dce8df5c217014" FOREIGN KEY ("studentId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission" ADD CONSTRAINT "FK_50a733b78f1899b4e5dcb3b8808" FOREIGN KEY ("submissionTypeId") REFERENCES "submission_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission" ADD CONSTRAINT "FK_ef66e9ee6b3d410818355457feb" FOREIGN KEY ("submissionStatusTypeId") REFERENCES "submission_status_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission" ADD CONSTRAINT "FK_4a023d83a821f7c96cf88f6efba" FOREIGN KEY ("beingProcessedId") REFERENCES "submission"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "prompt" ADD CONSTRAINT "FK_0af19afd2408758cd3b11349cb2" FOREIGN KEY ("promptTypeId") REFERENCES "prompt_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_owner" ADD CONSTRAINT "FK_5bfa128098cb8a4378df85bed73" FOREIGN KEY ("knowledgePointId") REFERENCES "knowledge_point"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_owner" ADD CONSTRAINT "FK_639a2280a06e3cc4f10fdc83399" FOREIGN KEY ("assignmentId") REFERENCES "assignment"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_owner" ADD CONSTRAINT "FK_7ed7f197bf17f0f9fbc42472db3" FOREIGN KEY ("classTopicId") REFERENCES "class_topic"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_owner" ADD CONSTRAINT "FK_383987673bf1639872ac9fb4608" FOREIGN KEY ("assignmentClassificationId") REFERENCES "assignment_classification"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "feedback_type" ADD CONSTRAINT "FK_a09542b95303eef05dafc1f93d9" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "feedback_knowledge_point" ADD CONSTRAINT "FK_54c8501acd947dd10b424cccce2" FOREIGN KEY ("assignmentId") REFERENCES "assignment"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "feedback_knowledge_point" ADD CONSTRAINT "FK_98d645a8326924f9ac61cde90b0" FOREIGN KEY ("knowledgePointId") REFERENCES "knowledge_point"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "feedback_knowledge_point" ADD CONSTRAINT "FK_40fdf8c1715e6abc2bf1e5afe1f" FOREIGN KEY ("submissionId") REFERENCES "submission"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "feedback_knowledge_point" ADD CONSTRAINT "FK_2442fed8dd90afd979d9cded4bf" FOREIGN KEY ("feedbackTypeId") REFERENCES "feedback_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "feedback_grade" ADD CONSTRAINT "FK_ebfd6066eac26d56809ef68dc44" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "feedback_grade" ADD CONSTRAINT "FK_5fa19f6245d549d3b3cd5eb2d7e" FOREIGN KEY ("rubricTypeId") REFERENCES "rubric_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "feedback_grade" ADD CONSTRAINT "FK_aef32b0adde042c7f52f2101572" FOREIGN KEY ("submissionId") REFERENCES "submission"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_overall_status_type" ADD CONSTRAINT "FK_0904c4bd09546b21363b5a004c6" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_status" ADD CONSTRAINT "FK_f811adb2013e9599b01fd4ecca5" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_status" ADD CONSTRAINT "FK_04a22a08c56a3df5fbd62c88af1" FOREIGN KEY ("assignmentId") REFERENCES "assignment"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_status" ADD CONSTRAINT "FK_b9e8b21dc417a55a3dd24dcc9ca" FOREIGN KEY ("assignmentOverallStatusTypeId") REFERENCES "assignment_overall_status_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_status" ADD CONSTRAINT "FK_1f58088bfc6dc3d8244932fbd23" FOREIGN KEY ("submissionStatusTypeId") REFERENCES "submission_status_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "assignment_status" DROP CONSTRAINT "FK_1f58088bfc6dc3d8244932fbd23"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_status" DROP CONSTRAINT "FK_b9e8b21dc417a55a3dd24dcc9ca"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_status" DROP CONSTRAINT "FK_04a22a08c56a3df5fbd62c88af1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_status" DROP CONSTRAINT "FK_f811adb2013e9599b01fd4ecca5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_overall_status_type" DROP CONSTRAINT "FK_0904c4bd09546b21363b5a004c6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "feedback_grade" DROP CONSTRAINT "FK_aef32b0adde042c7f52f2101572"`,
    );
    await queryRunner.query(
      `ALTER TABLE "feedback_grade" DROP CONSTRAINT "FK_5fa19f6245d549d3b3cd5eb2d7e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "feedback_grade" DROP CONSTRAINT "FK_ebfd6066eac26d56809ef68dc44"`,
    );
    await queryRunner.query(
      `ALTER TABLE "feedback_knowledge_point" DROP CONSTRAINT "FK_2442fed8dd90afd979d9cded4bf"`,
    );
    await queryRunner.query(
      `ALTER TABLE "feedback_knowledge_point" DROP CONSTRAINT "FK_40fdf8c1715e6abc2bf1e5afe1f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "feedback_knowledge_point" DROP CONSTRAINT "FK_98d645a8326924f9ac61cde90b0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "feedback_knowledge_point" DROP CONSTRAINT "FK_54c8501acd947dd10b424cccce2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "feedback_type" DROP CONSTRAINT "FK_a09542b95303eef05dafc1f93d9"`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_owner" DROP CONSTRAINT "FK_383987673bf1639872ac9fb4608"`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_owner" DROP CONSTRAINT "FK_7ed7f197bf17f0f9fbc42472db3"`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_owner" DROP CONSTRAINT "FK_639a2280a06e3cc4f10fdc83399"`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_owner" DROP CONSTRAINT "FK_5bfa128098cb8a4378df85bed73"`,
    );
    await queryRunner.query(
      `ALTER TABLE "prompt" DROP CONSTRAINT "FK_0af19afd2408758cd3b11349cb2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission" DROP CONSTRAINT "FK_4a023d83a821f7c96cf88f6efba"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission" DROP CONSTRAINT "FK_ef66e9ee6b3d410818355457feb"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission" DROP CONSTRAINT "FK_50a733b78f1899b4e5dcb3b8808"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission" DROP CONSTRAINT "FK_a174d175dc504dce8df5c217014"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission" DROP CONSTRAINT "FK_ef99745f278ca701c5efe5d8ddd"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission" DROP CONSTRAINT "FK_d636160b65a7e8c4e1cf89a9b04"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP CONSTRAINT "FK_5dacaf53959ff43e037aef25936"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP CONSTRAINT "FK_a456fa5522e96c62ce489643c88"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP CONSTRAINT "FK_55cf0cef71637c070b1aca4f7e2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP CONSTRAINT "FK_bce3c8ceab6b9d36cf00d52fc1c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP CONSTRAINT "FK_c0c7d988cace7dfea4febaae0b1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP CONSTRAINT "FK_2030a9a9d281e7dca96af8f2597"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP CONSTRAINT "FK_c8d77ae1e2cfb647f2a0b1de3b3"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_type" DROP CONSTRAINT "FK_a901ac3cabfd5f5a60d359a4c35"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_status_type" DROP CONSTRAINT "FK_6a00c9d47f9ce38848943990f99"`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookmark_folder" DROP CONSTRAINT "FK_68dc515eaac5727dfa7e45f3a6a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookmark_folder" DROP CONSTRAINT "FK_71f8a88ae423e8f5f0c7d8a151e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookmark" DROP CONSTRAINT "FK_6cec428f7dea13127ecb1d4dedc"`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookmark" DROP CONSTRAINT "FK_e389fc192c59bdce0847ef9ef8b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_type" DROP CONSTRAINT "FK_e6235558b4e46bbda184e8bff81"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_type" DROP CONSTRAINT "FK_ed30db234cc02235a10dc23ba54"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_type_usage_type" DROP CONSTRAINT "FK_ddc3d7f4bddda0b4b37d162b89a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "student_class_status" DROP CONSTRAINT "FK_31b95445dfe10b4f6daf4affa3e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "student_class_status" DROP CONSTRAINT "FK_4b3dd3b9e68c21a2ebb707bb74d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "student_class_status" DROP CONSTRAINT "FK_d6b15f76a08e962ef476fa599a5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "student_class_status" DROP CONSTRAINT "FK_edb431db6d636d73e84f1e7e08a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "student_class_status" DROP CONSTRAINT "FK_e0e47aa1369681db0c6ea1fbf0f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "student_class_status" DROP CONSTRAINT "FK_1cbd95e11f1bbcdb6da19f815c0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_progress" DROP CONSTRAINT "FK_dbb372c709fe0146dfa0fd4a97d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "student_class_status_type" DROP CONSTRAINT "FK_5b37ecbc4dc0a067982f6e9434e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "student_class_status_type" DROP CONSTRAINT "FK_ffe3cba399a921a6b40116596ef"`,
    );
    await queryRunner.query(
      `ALTER TABLE "file_extension" DROP CONSTRAINT "FK_bc09ec62d7a98223bf81dfb3a11"`,
    );
    await queryRunner.query(
      `ALTER TABLE "file_extension" DROP CONSTRAINT "FK_653827bfbe890be3af8bd57afa2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" DROP CONSTRAINT "FK_1180857c40d13d1a2dc6a7a7d91"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" DROP CONSTRAINT "FK_9bca3b08bdcbb3d52a7e6ab6794"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status" DROP CONSTRAINT "FK_31b9249ab5a6ebe611fd72ab903"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_course" DROP CONSTRAINT "FK_5bcf5b21bd81fed7fce081d2514"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_course" DROP CONSTRAINT "FK_f8eb97e0674d95bb512f32c9663"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_course" DROP CONSTRAINT "FK_d4cd2f7c65c09c55895c469dbb4"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_course" DROP CONSTRAINT "FK_67a940b1d7b3cc2f0e99ab6d23b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_course" DROP CONSTRAINT "FK_63b2ec4f34c89d4b1219f85a806"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_course" DROP CONSTRAINT "FK_063a54c5b7b29435e7a245744e5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "tutoring_subject" DROP CONSTRAINT "FK_6c101137339214b0511c6be152b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "tutoring_subject" DROP CONSTRAINT "FK_d2269640e45059521fed6e24f8b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "tutoring_subject" DROP CONSTRAINT "FK_9e254f91dd2a516589e915aa5fd"`,
    );
    await queryRunner.query(
      `ALTER TABLE "course" DROP CONSTRAINT "FK_1ab5f4c6750ce731af1ef60f526"`,
    );
    await queryRunner.query(
      `ALTER TABLE "course" DROP CONSTRAINT "FK_185bdae02bd62d9d4da3273c3b9"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_status_type" DROP CONSTRAINT "FK_f77d800a20e513487ac39244883"`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" DROP CONSTRAINT "FK_bb3de01d0985127f222d9f84fae"`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" DROP CONSTRAINT "FK_a7a01365a9a504c4ec3ef23cc74"`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" DROP CONSTRAINT "FK_037184e7ed8e0aee4d2e4269ab2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" DROP CONSTRAINT "FK_28fe8250d9bb31582a6fe0c6100"`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" DROP CONSTRAINT "FK_13e97b4a1d6074fd75ea1bb844e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" DROP CONSTRAINT "FK_679f64b19eeeb04d793e42433d1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" DROP CONSTRAINT "FK_5058309ae7a11dfd57c64804c27"`,
    );
    await queryRunner.query(
      `ALTER TABLE "email_status" DROP CONSTRAINT "FK_b46a1885f01df51a7711104f861"`,
    );
    await queryRunner.query(
      `ALTER TABLE "email_template" DROP CONSTRAINT "FK_ad65390d58441d34f1501e44852"`,
    );
    await queryRunner.query(
      `ALTER TABLE "email_template" DROP CONSTRAINT "FK_c160fe6234675fac031aa3e7c50"`,
    );
    await queryRunner.query(
      `ALTER TABLE "matrix" DROP CONSTRAINT "FK_d64c489df67db7872946c7dd990"`,
    );
    await queryRunner.query(
      `ALTER TABLE "matrix" DROP CONSTRAINT "FK_15e2292a6e6245f1a17594bcc9b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "matrix" DROP CONSTRAINT "FK_0a9154b616187ec780fe088d8d6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "matrix" DROP CONSTRAINT "FK_14137655ffa8557af5819c22aa5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point" DROP CONSTRAINT "FK_e9626da1c9c54dfd20e8a261700"`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point" DROP CONSTRAINT "FK_dc8ba97b8cf6e609072723c9e4c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_classification" DROP CONSTRAINT "FK_57d1eda2f8ffb9c53974e86bcf8"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link" DROP CONSTRAINT "FK_0f5aa7e1a56513390f800a57f9e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link" DROP CONSTRAINT "FK_a49bc78426ac7f2e266b20ab92d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link" DROP CONSTRAINT "FK_db2b6843cf6bb119a534d5a7cef"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_link_id_type" DROP CONSTRAINT "FK_208e00fd5044d293b6b1c129daa"`,
    );
    await queryRunner.query(
      `ALTER TABLE "event" DROP CONSTRAINT "FK_08799bd54dc1aeff21cef17605e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "event" DROP CONSTRAINT "FK_4db6d1ac45a58cb20e01ea9699c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "event_record_type" DROP CONSTRAINT "FK_3fd7c2021346bdc836e558f2386"`,
    );
    await queryRunner.query(
      `ALTER TABLE "event_action_type" DROP CONSTRAINT "FK_321f751fc14a641693e3f90a598"`,
    );
    await queryRunner.query(
      `ALTER TABLE "promo_code" DROP CONSTRAINT "FK_e06607df9c640cb03d035edee50"`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_trend" DROP CONSTRAINT "FK_6b061e1bd6a55618baed831bbc5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_trend" DROP CONSTRAINT "FK_e1f3d28c516ac8b0e0d3b069879"`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_trend" DROP CONSTRAINT "FK_d37a61d15fddda25a899d9c770b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_payment" DROP CONSTRAINT "FK_4095977f7b14bb905fd2f37823a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_payment" DROP CONSTRAINT "FK_9a70c56afa711c69a105c73de1a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "payment_processor" DROP CONSTRAINT "FK_53d046809a5432707bfaa7f666a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_trend_item" DROP CONSTRAINT "FK_4b15adccadf1a660cdabebe1c60"`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_trend_item" DROP CONSTRAINT "FK_2ed1537c49c4b21189a0d408f9f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_rubric" DROP CONSTRAINT "FK_74d107f7db69e8ef947c855c3bb"`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_rubric" DROP CONSTRAINT "FK_7f3e181432f36ef66309cf7bedf"`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_rubric" DROP CONSTRAINT "FK_cf3b9b2098737635869aff3e85f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" DROP CONSTRAINT "FK_bc6e8cc16b10ff4c182073629fc"`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" DROP CONSTRAINT "FK_47ec5a2152ccb0a9dfac01c09c7"`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" DROP CONSTRAINT "FK_10bb124b1f04cc39ea853996030"`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_name" DROP CONSTRAINT "FK_ddd15fa351b504fde0974a8594e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic" DROP CONSTRAINT "FK_c851e89322723bee77c5c49766b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic" DROP CONSTRAINT "FK_d74d6f77ba4bcfa14579db38e6a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic" DROP CONSTRAINT "FK_5a42efee803855a323b3977d7d6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" DROP CONSTRAINT "FK_abcafb3acacf04ddc354bf33ce0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" DROP CONSTRAINT "FK_780a475b79fbb18a3f713a0f0fc"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" DROP CONSTRAINT "FK_ec60f32bc1127104c3432f5bae4"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" DROP CONSTRAINT "FK_d3fca73615e2a23b391bda6f6b0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" DROP CONSTRAINT "FK_56faf82891c4df2b24563d662c6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" DROP CONSTRAINT "FK_3de374daa160ece05646a6700ea"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" DROP CONSTRAINT "FK_64d19d00d5fba444191a0c1cfc3"`,
    );
    await queryRunner.query(
      `ALTER TABLE "publication_type" DROP CONSTRAINT "FK_0993223210bfa0792b1adb27ec4"`,
    );
    await queryRunner.query(
      `ALTER TABLE "topic" DROP CONSTRAINT "FK_459845a3b6bb149b5070720d588"`,
    );
    await queryRunner.query(
      `ALTER TABLE "topic" DROP CONSTRAINT "FK_aa5f098e0104beb1cb72d7ed02d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_educational_background" DROP CONSTRAINT "FK_b48f089026b4364b2423d3dbee0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_attribute" DROP CONSTRAINT "FK_bf5961fa75b9b8e9ae675591701"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_attribute" DROP CONSTRAINT "FK_23a1f0a98f61e8b2428984b0dcf"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_attribute" DROP CONSTRAINT "FK_de5318c56d868e036080be3d560"`,
    );
    await queryRunner.query(
      `ALTER TABLE "attribute" DROP CONSTRAINT "FK_3f7ae1b44047cee60f087c629ca"`,
    );
    await queryRunner.query(
      `ALTER TABLE "attribute" DROP CONSTRAINT "FK_cdf69b1625a0672389402099292"`,
    );
    await queryRunner.query(
      `ALTER TABLE "attribute" DROP CONSTRAINT "FK_d894a287c6868a147a9d43902d0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "attribute_data_type" DROP CONSTRAINT "FK_2a7c5818ea67683cbb0faf3c641"`,
    );
    await queryRunner.query(
      `ALTER TABLE "service_provider_user" DROP CONSTRAINT "FK_329687c773ddf37abaa0fc257f8"`,
    );
    await queryRunner.query(
      `ALTER TABLE "service_provider_user" DROP CONSTRAINT "FK_b388200af755e16e3269a5f7085"`,
    );
    await queryRunner.query(
      `ALTER TABLE "service_provider" DROP CONSTRAINT "FK_1c1024e551479573d29dd46843d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_note" DROP CONSTRAINT "FK_f15040ab24b830e452c10d34eb6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_note" DROP CONSTRAINT "FK_236dbd155cee61376a015913576"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_link" DROP CONSTRAINT "FK_5c00febfe75122b982a85bb22b0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_link" DROP CONSTRAINT "FK_3731311e83aadd8a9cd55a3afbb"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_link" DROP CONSTRAINT "FK_ce2c061885b73f5fbd2a28ebd6f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_link" DROP CONSTRAINT "FK_f741c5ab3cd90afc2f7aab1de46"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_link" DROP CONSTRAINT "FK_7472330f0552eccc339cc7ed49b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_link_type" DROP CONSTRAINT "FK_06475b5a159c2b775952e18d41a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_onboarding" DROP CONSTRAINT "FK_29e7da6f0a940604a3c959cb25a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_c3479ace8ff00bcf6e80b98f342"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_2435ebc0be27a3e9f42ed24dc9d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_8cc6e3cbb6504191ec41c6ae1c4"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_74127d4bb190bdc1d6ef2b2eb3b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_938c49963d93873cdec6ae0c993"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_4bc7108e6674f725e56757f67da"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_24c5c1d9182b4016cb336be2566"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_f288b0a58105537a81f3c12ea76"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_ad23659763505a4a7ce68c248bd"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_54c61b5f3ea0e8d6d6cec77d301"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_c1274bf5412b430a3e0d1d63e46"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_aa764c387a599e8e8ea3e8473ae"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_4aaf6d02199282eb8d3931bff31"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_beb5846554bec348f6baf449e83"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_29f29dffce2845a1abc901d4e85"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_dfda472c0af7812401e592b6a61"`,
    );
    await queryRunner.query(
      `ALTER TABLE "city" DROP CONSTRAINT "FK_d0c8db87e454181f3a483ba733d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "state_province" DROP CONSTRAINT "FK_57d25d99b573b7ca42309fefe39"`,
    );
    await queryRunner.query(
      `ALTER TABLE "postal_code" DROP CONSTRAINT "FK_0d8d110b9a4448d38c2fa7f5148"`,
    );
    await queryRunner.query(
      `ALTER TABLE "country" DROP CONSTRAINT "FK_578f260ceb6e8a4a33268d442eb"`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" DROP CONSTRAINT "FK_6798fee5fdef78e8110269f419c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" DROP CONSTRAINT "FK_8caca2b07d288e145b392aa9a92"`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" DROP CONSTRAINT "FK_75757c334eb0c54effd1ee90e5e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "FK_ff52bc34d294ecb9b46fa5f7db5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "FK_de6d6403319e169b45ca2a68999"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "FK_8048e1e5fbd64f8c526e6fc6486"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "FK_16dd1ed9745ef21a557894468a4"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "FK_fc0768fc357dd768cdd9a2576b4"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "FK_1da7a9c3c5d1389a87df31e387e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_type" DROP CONSTRAINT "FK_219841517bd1fba10d965c0f51d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_type" DROP CONSTRAINT "FK_eba370044218fe4144d96997654"`,
    );
    await queryRunner.query(
      `ALTER TABLE "configuration" DROP CONSTRAINT "FK_0ebea625b9c070a9156d14964ad"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document" DROP CONSTRAINT "FK_a73f1d8ab01e270eff2d1170725"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document" DROP CONSTRAINT "FK_189ef079feb349f54b0744d612b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document" DROP CONSTRAINT "FK_b77a9b05873ffe09fc998a2dfe1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document" DROP CONSTRAINT "FK_9703ef59358ea636db5dea32ea8"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document" DROP CONSTRAINT "FK_fcf7475212483c929a072c6da29"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document" DROP CONSTRAINT "FK_dfcea06c9f090a968a8076dccb5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_type" DROP CONSTRAINT "FK_388cf8bd5f791db456f660bf6bf"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_access_permission" DROP CONSTRAINT "FK_4936e3015dfeef76ec633ffecc7"`,
    );
    await queryRunner.query(
      `ALTER TABLE "reading_difficulty_level" DROP CONSTRAINT "FK_b9bbf137eec4968cc7569edba9e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_bucket" DROP CONSTRAINT "FK_8c9a1c9daf73d76569e55ba3626"`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization_category" DROP CONSTRAINT "FK_e13642e249bea661cf73f6bab86"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_2b8b768c44288b2a64abebcb9f"`,
    );
    await queryRunner.query(`DROP TABLE "assignment_status"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_968678362d3f62e5eedc0da8d6"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_7017035799fd04f77e0321e60e"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_ca1d28e7094e132f26de092865"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_2b9f8c41ff812a276f4031bcba"`,
    );
    await queryRunner.query(`DROP TABLE "assignment_overall_status_type"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_d37bf95c31d666c978212c917a"`,
    );
    await queryRunner.query(`DROP TABLE "feedback_grade"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_314847e7948a42b838f04bf7ea"`,
    );
    await queryRunner.query(`DROP TABLE "feedback_knowledge_point"`);
    await queryRunner.query(`DROP TABLE "feedback_type"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_5bfa128098cb8a4378df85bed7"`,
    );
    await queryRunner.query(`DROP TABLE "knowledge_point_owner"`);
    await queryRunner.query(`DROP TABLE "prompt"`);
    await queryRunner.query(`DROP TABLE "prompt_type"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_06e0e7d44114baddc0b442ae77"`,
    );
    await queryRunner.query(`DROP TABLE "submission"`);
    await queryRunner.query(
      `DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "database" = $3 AND "schema" = $4 AND "table" = $5`,
      [
        'GENERATED_COLUMN',
        'submissionWeek',
        'letterly-local',
        'public',
        'submission',
      ],
    );
    await queryRunner.query(
      `DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "database" = $3 AND "schema" = $4 AND "table" = $5`,
      [
        'GENERATED_COLUMN',
        'submissionYear',
        'letterly-local',
        'public',
        'submission',
      ],
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_7f52979125c31332d0b7f7a87c"`,
    );
    await queryRunner.query(`DROP TABLE "assignment"`);
    await queryRunner.query(
      `DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "database" = $3 AND "schema" = $4 AND "table" = $5`,
      [
        'GENERATED_COLUMN',
        'createdWeek',
        'letterly-local',
        'public',
        'assignment',
      ],
    );
    await queryRunner.query(
      `DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "database" = $3 AND "schema" = $4 AND "table" = $5`,
      [
        'GENERATED_COLUMN',
        'createdYear',
        'letterly-local',
        'public',
        'assignment',
      ],
    );
    await queryRunner.query(`DROP TABLE "assignment_classification"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_c79dae537bbe64323b7430634a"`,
    );
    await queryRunner.query(`DROP TABLE "assignment_type"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_c56b1eeae2b9ac2cadd2a52292"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_765be43feddf8bd87956e80281"`,
    );
    await queryRunner.query(`DROP TABLE "submission_status_type"`);
    await queryRunner.query(`DROP TABLE "submission_timing_definition"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_255437809eb0655eb628ec2f96"`,
    );
    await queryRunner.query(`DROP TABLE "bookmark_folder"`);
    await queryRunner.query(`DROP TABLE "bookmark"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_98b15e75a9378ba05f084e4086"`,
    );
    await queryRunner.query(`DROP TABLE "submission_type"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_0f8a1a9e0a51ecd904f350bce3"`,
    );
    await queryRunner.query(`DROP TABLE "submission_type_usage_type"`);
    await queryRunner.query(`DROP TABLE "student_class_status"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_ff192276eec69a2c238af4d188"`,
    );
    await queryRunner.query(`DROP TABLE "assignment_progress"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_2ea6afafa15494610fb971c266"`,
    );
    await queryRunner.query(`DROP TABLE "student_class_status_type"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_a43315e5d7b61dd82d92df1987"`,
    );
    await queryRunner.query(`DROP TABLE "file_extension"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_0a01aba06b8c49f1fb656882c1"`,
    );
    await queryRunner.query(`DROP TABLE "document_link_status"`);
    await queryRunner.query(`DROP TABLE "user_course"`);
    await queryRunner.query(`DROP TABLE "tutoring_subject"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_a51415b79a821a272b293556ea"`,
    );
    await queryRunner.query(`DROP TABLE "course"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_5011a8bfe2484ae4ece01d1e28"`,
    );
    await queryRunner.query(`DROP TABLE "document_link_status_type"`);
    await queryRunner.query(`DROP TABLE "email"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_336bcfe5cb9745453915749982"`,
    );
    await queryRunner.query(`DROP TABLE "email_status"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_3d6bc0a6dcb6263a148907dd64"`,
    );
    await queryRunner.query(`DROP TABLE "email_template"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_f28adcd1aaa70dadde16992b51"`,
    );
    await queryRunner.query(`DROP TABLE "matrix"`);
    await queryRunner.query(
      `DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "database" = $3 AND "schema" = $4 AND "table" = $5`,
      ['GENERATED_COLUMN', 'week', 'letterly-local', 'public', 'matrix'],
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_5249fcdfa273f89551a4be02e9"`,
    );
    await queryRunner.query(`DROP TABLE "color_band"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_348679ca591c46766f2771f0fd"`,
    );
    await queryRunner.query(`DROP TABLE "knowledge_point"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_0aa525de150267f7e9ab798f31"`,
    );
    await queryRunner.query(`DROP TABLE "knowledge_point_classification"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_59363dbb6a06ea9569735776a8"`,
    );
    await queryRunner.query(`DROP TABLE "document_link"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_4601090810d5c874c2a789f103"`,
    );
    await queryRunner.query(`DROP TABLE "document_link_id_type"`);
    await queryRunner.query(`DROP TABLE "event"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_3ead0f86ddf7ad5a5b68c6bb3a"`,
    );
    await queryRunner.query(`DROP TABLE "event_record_type"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_324f721da68dd058f416d7ba3c"`,
    );
    await queryRunner.query(`DROP TABLE "event_action_type"`);
    await queryRunner.query(`DROP TABLE "promo_code"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_141b99a0495ba278f9e8ec2c48"`,
    );
    await queryRunner.query(`DROP TABLE "statistic_trend"`);
    await queryRunner.query(`DROP TABLE "user_payment"`);
    await queryRunner.query(`DROP TABLE "payment_processor"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_046adf1c68b2ff7125130248b0"`,
    );
    await queryRunner.query(`DROP TABLE "statistic_trend_item"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_f108f25bf401466a4517bb66dc"`,
    );
    await queryRunner.query(`DROP TABLE "statistic_rubric"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_389967e4cd56e9e9bf4f8b9670"`,
    );
    await queryRunner.query(`DROP TABLE "rubric_type"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_479613b0d90fc5657c5090ad9e"`,
    );
    await queryRunner.query(`DROP TABLE "rubric_name"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_be6a7c74cc87df8af48bd7530e"`,
    );
    await queryRunner.query(`DROP TABLE "statistic"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_efe951ca90c8ad9a418eaec1ef"`,
    );
    await queryRunner.query(`DROP TABLE "class_topic"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_7f996eecfc7f5a33e6538d3092"`,
    );
    await queryRunner.query(`DROP TABLE "publication_type"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_c6f6f24d6d6254341ed3fe25ed"`,
    );
    await queryRunner.query(`DROP TABLE "topic"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_78373d0652f60222c2be3760bf"`,
    );
    await queryRunner.query(`DROP TABLE "user_educational_background"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_1dbd117a03ab3d6f86d18835e3"`,
    );
    await queryRunner.query(`DROP TABLE "user_attribute"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_005a4eedaa936afeb6f398ec4c"`,
    );
    await queryRunner.query(`DROP TABLE "attribute"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_ac703efa23649823e58e04bac3"`,
    );
    await queryRunner.query(`DROP TABLE "attribute_data_type"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_45f446ff217af1e4732f7187cf"`,
    );
    await queryRunner.query(`DROP TABLE "service_provider_user"`);
    await queryRunner.query(`DROP TABLE "service_provider"`);
    await queryRunner.query(`DROP TABLE "user_note"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_01a0d879059a483b4de4c9a136"`,
    );
    await queryRunner.query(`DROP TABLE "user_link"`);
    await queryRunner.query(`DROP TABLE "user_link_object_type"`);
    await queryRunner.query(`DROP TABLE "user_link_type"`);
    await queryRunner.query(`DROP TABLE "user_onboarding"`);
    await queryRunner.query(`DROP TABLE "user_relationship_type"`);
    await queryRunner.query(`DROP TABLE "user"`);
    await queryRunner.query(
      `DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "database" = $3 AND "schema" = $4 AND "table" = $5`,
      ['GENERATED_COLUMN', 'fullUserName', 'letterly-local', 'public', 'user'],
    );
    await queryRunner.query(`DROP TABLE "user_link_status"`);
    await queryRunner.query(`DROP TABLE "group_number"`);
    await queryRunner.query(`DROP TABLE "user_phone"`);
    await queryRunner.query(`DROP TABLE "user_email"`);
    await queryRunner.query(`DROP TABLE "city"`);
    await queryRunner.query(`DROP TABLE "state_province"`);
    await queryRunner.query(`DROP TABLE "postal_code"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_42fbffc17323ca99d5a84be627"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_6fabfaf8f4188491dc535d8861"`,
    );
    await queryRunner.query(`DROP TABLE "country"`);
    await queryRunner.query(`DROP TABLE "user_type"`);
    await queryRunner.query(`DROP TABLE "organization"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_f33e7c770ae4a3495cf86968ea"`,
    );
    await queryRunner.query(`DROP TABLE "class"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_64e9a6d7f78be8486b6a4972b3"`,
    );
    await queryRunner.query(`DROP TABLE "class_type"`);
    await queryRunner.query(`DROP TABLE "configuration"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_f782ff5508ee1685d1d7316724"`,
    );
    await queryRunner.query(`DROP TABLE "document"`);
    await queryRunner.query(
      `DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "database" = $3 AND "schema" = $4 AND "table" = $5`,
      [
        'GENERATED_COLUMN',
        'publishedWeek',
        'letterly-local',
        'public',
        'document',
      ],
    );
    await queryRunner.query(
      `DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "database" = $3 AND "schema" = $4 AND "table" = $5`,
      [
        'GENERATED_COLUMN',
        'publishedYear',
        'letterly-local',
        'public',
        'document',
      ],
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_ba8bdff4348acd629150f262e3"`,
    );
    await queryRunner.query(`DROP TABLE "document_type"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_88a41f14e56a449202952977b1"`,
    );
    await queryRunner.query(`DROP TABLE "document_access_permission"`);
    await queryRunner.query(`DROP TABLE "reading_difficulty_level"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_bb9e1751c048d4de3744407309"`,
    );
    await queryRunner.query(`DROP TABLE "document_bucket"`);
    await queryRunner.query(`DROP TABLE "organization_category"`);
    await queryRunner.query(`DROP TABLE "language"`);
  }
}
