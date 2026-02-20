import { MigrationInterface, QueryRunner } from 'typeorm';

export class IndexesAndColors1726073797071 implements MigrationInterface {
  name = 'IndexesAndColors1726073797071';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_bb9e1751c048d4de3744407309"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_88a41f14e56a449202952977b1"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_ba8bdff4348acd629150f262e3"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_f782ff5508ee1685d1d7316724"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_64e9a6d7f78be8486b6a4972b3"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_1f733a5afe903d02a44d93bd2a"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_6fabfaf8f4188491dc535d8861"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_42fbffc17323ca99d5a84be627"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_2a4c886732825f4c751df206e1"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_78373d0652f60222c2be3760bf"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_ac703efa23649823e58e04bac3"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_005a4eedaa936afeb6f398ec4c"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_1dbd117a03ab3d6f86d18835e3"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_45f446ff217af1e4732f7187cf"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_c6f6f24d6d6254341ed3fe25ed"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_7f996eecfc7f5a33e6538d3092"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_be6a7c74cc87df8af48bd7530e"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_046adf1c68b2ff7125130248b0"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_141b99a0495ba278f9e8ec2c48"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_479613b0d90fc5657c5090ad9e"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_f108f25bf401466a4517bb66dc"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_0aa525de150267f7e9ab798f31"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_348679ca591c46766f2771f0fd"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_5249fcdfa273f89551a4be02e9"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_f28adcd1aaa70dadde16992b51"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_324f721da68dd058f416d7ba3c"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_3ead0f86ddf7ad5a5b68c6bb3a"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_336bcfe5cb9745453915749982"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_f76ae8ad0e1fc68b852e2f3747"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_59363dbb6a06ea9569735776a8"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_5011a8bfe2484ae4ece01d1e28"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_0a01aba06b8c49f1fb656882c1"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_3d6bc0a6dcb6263a148907dd64"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_a51415b79a821a272b293556ea"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_a43315e5d7b61dd82d92df1987"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_2ea6afafa15494610fb971c266"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_ff192276eec69a2c238af4d188"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_c79dae537bbe64323b7430634a"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_2b9f8c41ff812a276f4031bcba"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_765be43feddf8bd87956e80281"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_c56b1eeae2b9ac2cadd2a52292"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_2b8b768c44288b2a64abebcb9f"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_7f52979125c31332d0b7f7a87c"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_0f8a1a9e0a51ecd904f350bce3"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_06e0e7d44114baddc0b442ae77"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_314847e7948a42b838f04bf7ea"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_d37bf95c31d666c978212c917a"`,
    );
    await queryRunner.query(`ALTER TABLE "color_band" DROP COLUMN "color"`);
    await queryRunner.query(
      `ALTER TABLE "assignment_overall_status_type" DROP COLUMN "color"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_status_type" DROP COLUMN "color"`,
    );
    await queryRunner.query(
      `ALTER TABLE "color_band" ADD "textColor" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "color_band" ADD "boxColor" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_overall_status_type" ADD "textColor" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_overall_status_type" ADD "boxColor" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_status_type" ADD "textColor" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_status_type" ADD "boxColor" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "email_status" ALTER COLUMN "textColor" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "email_status" ALTER COLUMN "boxColor" DROP NOT NULL`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_bucket_name_UNIQUE" ON "document_bucket" ("organizationId", "bucketName") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_doc_access_perm_name_UNIQUE" ON "document_access_permission" ("languageId", "documentAccessPermissionName") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_doc_type_name_UNIQUE" ON "document_type" ("languageId", "documentTypeName") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_doc_path_UNIQUE" ON "document" ("organizationId", "documentPath") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_lang_class_type_UNIQUE" ON "class_type" ("organizationId", "languageId", "classType") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_class_name_UNIQUE" ON "class" ("organizationId", "className") WHERE "deletedAt" IS NULL`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_country_code_UNIQUE" ON "country" ("languageId", "countryCode") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_country_name_UNIQUE" ON "country" ("languageId", "countryName") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "cognito_username_cognito_id_org_UNIQUE" ON "user" ("cognitoUsername", "cognitoId", "organizationId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "user_educational_school_UNIQUE" ON "user_educational_background" ("userId", "educationalSchool") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_data_type_UNIQUE" ON "attribute_data_type" ("languageId", "dataTypeName") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_lang_attr_UNIQUE" ON "attribute" ("organizationId", "languageId", "attributeName") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_user_attr_UNIQUE" ON "user_attribute" ("organizationId", "userId", "attributeId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "sp_user_UNIQUE" ON "service_provider_user" ("serviceProviderId", "userId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_lang_topic_name_UNIQUE" ON "topic" ("organizationId", "languageId", "topicName") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_publication_type_UNIQUE" ON "publication_type" ("languageId", "publicationType") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_student_created_at_UNIQUE" ON "statistic" ("organizationId", "studentId", "createdAt") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_created_at_UNIQUE" ON "statistic_trend_item" ("organizationId", "createdAt") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_user_created_at_UNIQUE" ON "statistic_trend" ("organizationId", "userId", "createdAt") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_rubric_name_UNIQUE" ON "rubric_name" ("languageId", "rubricName") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_statistic_rubric_type_UNIQUE" ON "statistic_rubric" ("organizationId", "statisticId", "rubricTypeId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_knowledge_point_classification_name_UNIQUE" ON "knowledge_point_classification" ("languageId", "knowledgePointClassificationName") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_knowledge_point_classification_knowledge_point_name_UNIQUE" ON "knowledge_point" ("languageId", "knowledgePointClassificationId", "knowledgePointName") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "from_to_number_UNIQUE" ON "color_band" ("from", "to", "number") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_student_UNIQUE" ON "matrix" ("organizationId", "studentId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_action_UNIQUE" ON "event_action_type" ("languageId", "action") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "table_type_event_action_type_UNIQUE" ON "event_record_type" ("tableType", "eventActionTypeId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_email_status_UNIQUE" ON "email_status" ("languageId", "emailStatus") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_doc_link_id_type_name_UNIQUE" ON "document_link_id_type" ("languageId", "documentLinkIdTypeName") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "doc_doc_link_id_type_UNIQUE" ON "document_link" ("documentId", "documentLinkIdTypeId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_doc_link_status_type_UNIQUE" ON "document_link_status_type" ("languageId", "documentLinkStatusType") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "doc_doc_link_status_type_UNIQUE" ON "document_link_status" ("documentId", "documentLinkStatusTypeId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_sub_UNIQUE" ON "email_template" ("organizationId", "subject") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_lang_course_name_UNIQUE" ON "course" ("organizationId", "languageId", "courseName") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "user_type_file_extension_UNIQUE" ON "file_extension" ("userTypeId", "fileExtension") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_lang_student_class_status_type_UNIQUE" ON "student_class_status_type" ("organizationId", "languageId", "studentClassStatusType") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_progress_UNIQUE" ON "assignment_progress" ("languageId", "progress") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_assignment_type_UNIQUE" ON "assignment_type" ("languageId", "assignmentType") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_assignment_overall_status_UNIQUE" ON "assignment_overall_status_type" ("languageId", "assignmentOverallStatus") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_text_box_color_UNIQE" ON "submission_status_type" ("languageId", "textColor", "boxColor") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_submission_status_type_name_UNIQUE" ON "submission_status_type" ("languageId", "submissionStatusTypeName") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "user_assignment_UNIQUE" ON "assignment_status" ("userId", "assignmentId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_assignment_name_created_year_created_week_UNIQUE" ON "assignment" ("languageId", "assignmentName", "createdYear", "createdWeek") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_submission_type_usage_name_UNIQUE" ON "submission_type_usage_type" ("languageId", "submissionTypeUsageName") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_assignment_student_submission_type_UNIQUE" ON "submission" ("organizationId", "assignmentId", "studentId", "submissionTypeId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "submission_knowledge_point_ai_generated_UNIQUE" ON "feedback_knowledge_point" ("submissionId", "knowledgePointId", "aiGenerated") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "rubric_type_submission_UNIQUE" ON "feedback_grade" ("rubricTypeId", "submissionId") `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."rubric_type_submission_UNIQUE"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."submission_knowledge_point_ai_generated_UNIQUE"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."org_assignment_student_submission_type_UNIQUE"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."lang_submission_type_usage_name_UNIQUE"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."lang_assignment_name_created_year_created_week_UNIQUE"`,
    );
    await queryRunner.query(`DROP INDEX "public"."user_assignment_UNIQUE"`);
    await queryRunner.query(
      `DROP INDEX "public"."lang_submission_status_type_name_UNIQUE"`,
    );
    await queryRunner.query(`DROP INDEX "public"."lang_text_box_color_UNIQE"`);
    await queryRunner.query(
      `DROP INDEX "public"."lang_assignment_overall_status_UNIQUE"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."lang_assignment_type_UNIQUE"`,
    );
    await queryRunner.query(`DROP INDEX "public"."lang_progress_UNIQUE"`);
    await queryRunner.query(
      `DROP INDEX "public"."org_lang_student_class_status_type_UNIQUE"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."user_type_file_extension_UNIQUE"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."org_lang_course_name_UNIQUE"`,
    );
    await queryRunner.query(`DROP INDEX "public"."org_sub_UNIQUE"`);
    await queryRunner.query(
      `DROP INDEX "public"."doc_doc_link_status_type_UNIQUE"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."lang_doc_link_status_type_UNIQUE"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."doc_doc_link_id_type_UNIQUE"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."lang_doc_link_id_type_name_UNIQUE"`,
    );
    await queryRunner.query(`DROP INDEX "public"."lang_email_status_UNIQUE"`);
    await queryRunner.query(
      `DROP INDEX "public"."table_type_event_action_type_UNIQUE"`,
    );
    await queryRunner.query(`DROP INDEX "public"."lang_action_UNIQUE"`);
    await queryRunner.query(`DROP INDEX "public"."org_student_UNIQUE"`);
    await queryRunner.query(`DROP INDEX "public"."from_to_number_UNIQUE"`);
    await queryRunner.query(
      `DROP INDEX "public"."lang_knowledge_point_classification_knowledge_point_name_UNIQUE"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."lang_knowledge_point_classification_name_UNIQUE"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."org_statistic_rubric_type_UNIQUE"`,
    );
    await queryRunner.query(`DROP INDEX "public"."lang_rubric_name_UNIQUE"`);
    await queryRunner.query(`DROP INDEX "public"."org_user_created_at_UNIQUE"`);
    await queryRunner.query(`DROP INDEX "public"."org_created_at_UNIQUE"`);
    await queryRunner.query(
      `DROP INDEX "public"."org_student_created_at_UNIQUE"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."lang_publication_type_UNIQUE"`,
    );
    await queryRunner.query(`DROP INDEX "public"."org_lang_topic_name_UNIQUE"`);
    await queryRunner.query(`DROP INDEX "public"."sp_user_UNIQUE"`);
    await queryRunner.query(`DROP INDEX "public"."org_user_attr_UNIQUE"`);
    await queryRunner.query(`DROP INDEX "public"."org_lang_attr_UNIQUE"`);
    await queryRunner.query(`DROP INDEX "public"."lang_data_type_UNIQUE"`);
    await queryRunner.query(
      `DROP INDEX "public"."user_educational_school_UNIQUE"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."cognito_username_cognito_id_org_UNIQUE"`,
    );
    await queryRunner.query(`DROP INDEX "public"."lang_country_name_UNIQUE"`);
    await queryRunner.query(`DROP INDEX "public"."lang_country_code_UNIQUE"`);
    await queryRunner.query(`DROP INDEX "public"."org_class_name_UNIQUE"`);
    await queryRunner.query(`DROP INDEX "public"."org_lang_class_type_UNIQUE"`);
    await queryRunner.query(`DROP INDEX "public"."org_doc_path_UNIQUE"`);
    await queryRunner.query(`DROP INDEX "public"."lang_doc_type_name_UNIQUE"`);
    await queryRunner.query(
      `DROP INDEX "public"."lang_doc_access_perm_name_UNIQUE"`,
    );
    await queryRunner.query(`DROP INDEX "public"."org_bucket_name_UNIQUE"`);
    await queryRunner.query(
      `ALTER TABLE "email_status" ALTER COLUMN "boxColor" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "email_status" ALTER COLUMN "textColor" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_status_type" DROP COLUMN "boxColor"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_status_type" DROP COLUMN "textColor"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_overall_status_type" DROP COLUMN "boxColor"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_overall_status_type" DROP COLUMN "textColor"`,
    );
    await queryRunner.query(`ALTER TABLE "color_band" DROP COLUMN "boxColor"`);
    await queryRunner.query(`ALTER TABLE "color_band" DROP COLUMN "textColor"`);
    await queryRunner.query(
      `ALTER TABLE "submission_status_type" ADD "color" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_overall_status_type" ADD "color" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "color_band" ADD "color" character varying NOT NULL`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_d37bf95c31d666c978212c917a" ON "feedback_grade" ("rubricTypeId", "submissionId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_314847e7948a42b838f04bf7ea" ON "feedback_knowledge_point" ("aiGenerated", "knowledgePointId", "submissionId") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_06e0e7d44114baddc0b442ae77" ON "submission" ("organizationId", "assignmentId", "studentId", "submissionTypeId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_0f8a1a9e0a51ecd904f350bce3" ON "submission_type_usage_type" ("submissionTypeUsageName", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_7f52979125c31332d0b7f7a87c" ON "assignment" ("assignmentName", "createdYear", "createdWeek", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_2b8b768c44288b2a64abebcb9f" ON "assignment_status" ("userId", "assignmentId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_c56b1eeae2b9ac2cadd2a52292" ON "submission_status_type" ("submissionStatusTypeName", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_765be43feddf8bd87956e80281" ON "submission_status_type" ("color", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_2b9f8c41ff812a276f4031bcba" ON "assignment_overall_status_type" ("assignmentOverallStatus", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_c79dae537bbe64323b7430634a" ON "assignment_type" ("assignmentType", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_ff192276eec69a2c238af4d188" ON "assignment_progress" ("progress", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_2ea6afafa15494610fb971c266" ON "student_class_status_type" ("studentClassStatusType", "organizationId", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_a43315e5d7b61dd82d92df1987" ON "file_extension" ("fileExtension", "userTypeId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_a51415b79a821a272b293556ea" ON "course" ("courseName", "organizationId", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_3d6bc0a6dcb6263a148907dd64" ON "email_template" ("subject", "organizationId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_0a01aba06b8c49f1fb656882c1" ON "document_link_status" ("documentId", "documentLinkStatusTypeId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_5011a8bfe2484ae4ece01d1e28" ON "document_link_status_type" ("documentLinkStatusType", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_59363dbb6a06ea9569735776a8" ON "document_link" ("documentId", "documentLinkIdTypeId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_f76ae8ad0e1fc68b852e2f3747" ON "document_link_id_type" ("documentLinkIdTypeName", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_336bcfe5cb9745453915749982" ON "email_status" ("emailStatus", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_3ead0f86ddf7ad5a5b68c6bb3a" ON "event_record_type" ("tableType", "eventActionTypeId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_324f721da68dd058f416d7ba3c" ON "event_action_type" ("action", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_f28adcd1aaa70dadde16992b51" ON "matrix" ("organizationId", "studentId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_5249fcdfa273f89551a4be02e9" ON "color_band" ("from", "to", "number") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_348679ca591c46766f2771f0fd" ON "knowledge_point" ("knowledgePointName", "languageId", "knowledgePointClassificationId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_0aa525de150267f7e9ab798f31" ON "knowledge_point_classification" ("knowledgePointClassificationName", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_f108f25bf401466a4517bb66dc" ON "statistic_rubric" ("organizationId", "statisticId", "rubricTypeId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_479613b0d90fc5657c5090ad9e" ON "rubric_name" ("rubricName", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_141b99a0495ba278f9e8ec2c48" ON "statistic_trend" ("createdAt", "organizationId", "userId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_046adf1c68b2ff7125130248b0" ON "statistic_trend_item" ("createdAt", "organizationId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_be6a7c74cc87df8af48bd7530e" ON "statistic" ("createdAt", "organizationId", "studentId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_7f996eecfc7f5a33e6538d3092" ON "publication_type" ("publicationType", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_c6f6f24d6d6254341ed3fe25ed" ON "topic" ("topicName", "organizationId", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_45f446ff217af1e4732f7187cf" ON "service_provider_user" ("serviceProviderId", "userId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_1dbd117a03ab3d6f86d18835e3" ON "user_attribute" ("organizationId", "userId", "attributeId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_005a4eedaa936afeb6f398ec4c" ON "attribute" ("attributeName", "organizationId", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_ac703efa23649823e58e04bac3" ON "attribute_data_type" ("dataTypeName", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_78373d0652f60222c2be3760bf" ON "user_educational_background" ("educationalSchool", "userId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_2a4c886732825f4c751df206e1" ON "user" ("cognitoUsername", "cognitoId", "organizationId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_42fbffc17323ca99d5a84be627" ON "country" ("countryName", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_6fabfaf8f4188491dc535d8861" ON "country" ("countryCode", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_1f733a5afe903d02a44d93bd2a" ON "class" ("className", "organizationId") WHERE ("deletedAt" IS NULL)`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_64e9a6d7f78be8486b6a4972b3" ON "class_type" ("classType", "organizationId", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_f782ff5508ee1685d1d7316724" ON "document" ("documentPath", "organizationId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_ba8bdff4348acd629150f262e3" ON "document_type" ("documentTypeName", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_88a41f14e56a449202952977b1" ON "document_access_permission" ("documentAccessPermissionName", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_bb9e1751c048d4de3744407309" ON "document_bucket" ("bucketName", "organizationId") `,
    );
  }
}
