import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class CreateMissingDocumentBuckets1765950000000
  implements MigrationInterface
{
  name = 'CreateMissingDocumentBuckets1765950000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create DocumentBucket record for organization "letterly" only if it doesn't have one
    // The bucket name follows the pattern: org-{organizationId}-{random3chars}-{timestamp}
    // Using md5 hash to generate random 3-character string (lowercase letters)
    // Timestamp is in milliseconds (epoch * 1000)
    // bucketName and bucketId must be the same value
    await queryRunner.query(`
      INSERT INTO ${DB_TABLES.DOCUMENT_BUCKET} ("bucketName", "bucketId", "organizationId")
      WITH bucket_data AS (
        SELECT 
          o.id as org_id,
          'org-' || o.id || '-' || 
          lower(substr(md5(random()::text || o.id::text || clock_timestamp()::text), 1, 3)) || '-' || 
          floor(extract(epoch from clock_timestamp()) * 1000)::bigint::text as bucket_name
        FROM ${DB_TABLES.ORGANIZATION} o
        LEFT JOIN ${DB_TABLES.DOCUMENT_BUCKET} db ON o.id = db."organizationId"
        WHERE o."organizationShortName" = 'letterly'
          AND o."deletedAt" IS NULL
          AND db.id IS NULL
      )
      SELECT 
        bucket_name,
        bucket_name,
        org_id
      FROM bucket_data;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Remove DocumentBucket record for organization "letterly" that was created by this migration
    await queryRunner.query(`
      DELETE FROM ${DB_TABLES.DOCUMENT_BUCKET}
      WHERE "organizationId" IN (
        SELECT id FROM ${DB_TABLES.ORGANIZATION}
        WHERE "organizationShortName" = 'letterly'
      );
    `);
  }
}
