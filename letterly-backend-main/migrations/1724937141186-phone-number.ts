import { MigrationInterface, QueryRunner } from "typeorm";

export class PhoneNumber1724937141186 implements MigrationInterface {
    name = 'PhoneNumber1724937141186'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_phone" ALTER COLUMN "phoneNumber" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_phone" ALTER COLUMN "phoneNumber" SET NOT NULL`);
    }

}
