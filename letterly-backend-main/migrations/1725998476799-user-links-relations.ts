import { MigrationInterface, QueryRunner } from "typeorm";

export class UserLinksRelations1725998476799 implements MigrationInterface {
    name = 'UserLinksRelations1725998476799'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_link" DROP CONSTRAINT "FK_7472330f0552eccc339cc7ed49b"`);
        await queryRunner.query(`ALTER TABLE "user_link" DROP CONSTRAINT "FK_ce2c061885b73f5fbd2a28ebd6f"`);
        await queryRunner.query(`ALTER TABLE "user_link" DROP CONSTRAINT "FK_3731311e83aadd8a9cd55a3afbb"`);
        await queryRunner.query(`ALTER TABLE "user_link" DROP CONSTRAINT "FK_5c00febfe75122b982a85bb22b0"`);
        await queryRunner.query(`DROP INDEX "public"."user_link_UNIQUE"`);
        await queryRunner.query(`ALTER TABLE "user_link" DROP CONSTRAINT "REL_7472330f0552eccc339cc7ed49"`);
        await queryRunner.query(`ALTER TABLE "user_link" DROP CONSTRAINT "REL_ce2c061885b73f5fbd2a28ebd6"`);
        await queryRunner.query(`ALTER TABLE "user_link" DROP CONSTRAINT "REL_3731311e83aadd8a9cd55a3afb"`);
        await queryRunner.query(`ALTER TABLE "user_link" DROP CONSTRAINT "REL_5c00febfe75122b982a85bb22b"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "user_link_UNIQUE" ON "user_link" ("fromId", "toId", "userLinkTypeId") `);
        await queryRunner.query(`ALTER TABLE "user_link" ADD CONSTRAINT "FK_7472330f0552eccc339cc7ed49b" FOREIGN KEY ("fromId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_link" ADD CONSTRAINT "FK_ce2c061885b73f5fbd2a28ebd6f" FOREIGN KEY ("userLinkTypeId") REFERENCES "user_link_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_link" ADD CONSTRAINT "FK_3731311e83aadd8a9cd55a3afbb" FOREIGN KEY ("userLinkObjectTypeId") REFERENCES "user_link_object_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_link" ADD CONSTRAINT "FK_5c00febfe75122b982a85bb22b0" FOREIGN KEY ("userLinkStatusId") REFERENCES "user_link_status"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_link" DROP CONSTRAINT "FK_5c00febfe75122b982a85bb22b0"`);
        await queryRunner.query(`ALTER TABLE "user_link" DROP CONSTRAINT "FK_3731311e83aadd8a9cd55a3afbb"`);
        await queryRunner.query(`ALTER TABLE "user_link" DROP CONSTRAINT "FK_ce2c061885b73f5fbd2a28ebd6f"`);
        await queryRunner.query(`ALTER TABLE "user_link" DROP CONSTRAINT "FK_7472330f0552eccc339cc7ed49b"`);
        await queryRunner.query(`DROP INDEX "public"."user_link_UNIQUE"`);
        await queryRunner.query(`ALTER TABLE "user_link" ADD CONSTRAINT "REL_5c00febfe75122b982a85bb22b" UNIQUE ("userLinkStatusId")`);
        await queryRunner.query(`ALTER TABLE "user_link" ADD CONSTRAINT "REL_3731311e83aadd8a9cd55a3afb" UNIQUE ("userLinkObjectTypeId")`);
        await queryRunner.query(`ALTER TABLE "user_link" ADD CONSTRAINT "REL_ce2c061885b73f5fbd2a28ebd6" UNIQUE ("userLinkTypeId")`);
        await queryRunner.query(`ALTER TABLE "user_link" ADD CONSTRAINT "REL_7472330f0552eccc339cc7ed49" UNIQUE ("fromId")`);
        await queryRunner.query(`CREATE UNIQUE INDEX "user_link_UNIQUE" ON "user_link" ("fromId", "toId", "userLinkTypeId") `);
        await queryRunner.query(`ALTER TABLE "user_link" ADD CONSTRAINT "FK_5c00febfe75122b982a85bb22b0" FOREIGN KEY ("userLinkStatusId") REFERENCES "user_link_status"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_link" ADD CONSTRAINT "FK_3731311e83aadd8a9cd55a3afbb" FOREIGN KEY ("userLinkObjectTypeId") REFERENCES "user_link_object_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_link" ADD CONSTRAINT "FK_ce2c061885b73f5fbd2a28ebd6f" FOREIGN KEY ("userLinkTypeId") REFERENCES "user_link_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_link" ADD CONSTRAINT "FK_7472330f0552eccc339cc7ed49b" FOREIGN KEY ("fromId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
