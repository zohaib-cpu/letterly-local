import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class FilexExtensionUpdate1729745352378 implements MigrationInterface {
    name = 'FilexExtensionUpdate1729745352378'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            INSERT INTO "${DB_TABLES.FILE_EXTENSION}" ("code", "fileExtension", "userTypeId", "documentTypeId")
            VALUES 
            ('png', 'png', 1, 2),
            ('jpg', 'jpg', 1, 2),
            ('jpeg', 'jpeg', 1, 2),
            ('pdf', 'pdf', 2, 4),
            ('png', 'png', 2, 2),
            ('doc', 'doc', 1, 1),
            ('docx', 'docx', 1, 1),
            ('doc', 'doc', 2, 1),
            ('docx', 'docx', 2, 1),
            ('ppt', 'ppt', 2, 3),
            ('pptx', 'pptx', 2, 3)
            ON CONFLICT ("userTypeId", "fileExtension") DO UPDATE
            SET "code" = EXCLUDED.code, "fileExtension" = EXCLUDED."fileExtension", "userTypeId" = EXCLUDED."userTypeId", "documentTypeId" = EXCLUDED."documentTypeId"
          `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {}

}
