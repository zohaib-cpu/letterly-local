import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddedCoachForClasses1729091707284 implements MigrationInterface {
  name = 'AddedCoachForClasses1729091707284';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "class" ADD "coachId" bigint`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "class" DROP COLUMN "coachId"`);
  }
}
