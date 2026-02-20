import { MigrationInterface, QueryRunner } from "typeorm";

export class PromoCodeUnique1736328640803 implements MigrationInterface {
    name = 'PromoCodeUnique1736328640803'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE UNIQUE INDEX "promoCode_organization_UNIQUE" ON "promo_code" ("promoCode", "organizationId") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."promoCode_organization_UNIQUE"`);
    }

}
