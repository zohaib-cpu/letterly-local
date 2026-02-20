import { MigrationInterface, QueryRunner } from "typeorm";

export class RemoveUniqueConstraintFromEvent1725462761600 implements MigrationInterface {
    name = 'RemoveUniqueConstraintFromEvent1725462761600'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "event" DROP CONSTRAINT "FK_4db6d1ac45a58cb20e01ea9699c"`);
        await queryRunner.query(`ALTER TABLE "event" DROP CONSTRAINT "FK_08799bd54dc1aeff21cef17605e"`);
        await queryRunner.query(`ALTER TABLE "event" DROP CONSTRAINT "REL_4db6d1ac45a58cb20e01ea9699"`);
        await queryRunner.query(`ALTER TABLE "event" DROP CONSTRAINT "REL_08799bd54dc1aeff21cef17605"`);
        await queryRunner.query(`ALTER TABLE "event" ADD CONSTRAINT "FK_4db6d1ac45a58cb20e01ea9699c" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "event" ADD CONSTRAINT "FK_08799bd54dc1aeff21cef17605e" FOREIGN KEY ("eventRecordTypeId") REFERENCES "event_record_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "event" DROP CONSTRAINT "FK_08799bd54dc1aeff21cef17605e"`);
        await queryRunner.query(`ALTER TABLE "event" DROP CONSTRAINT "FK_4db6d1ac45a58cb20e01ea9699c"`);
        await queryRunner.query(`ALTER TABLE "event" ADD CONSTRAINT "REL_08799bd54dc1aeff21cef17605" UNIQUE ("eventRecordTypeId")`);
        await queryRunner.query(`ALTER TABLE "event" ADD CONSTRAINT "REL_4db6d1ac45a58cb20e01ea9699" UNIQUE ("organizationId")`);
        await queryRunner.query(`ALTER TABLE "event" ADD CONSTRAINT "FK_08799bd54dc1aeff21cef17605e" FOREIGN KEY ("eventRecordTypeId") REFERENCES "event_record_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "event" ADD CONSTRAINT "FK_4db6d1ac45a58cb20e01ea9699c" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
