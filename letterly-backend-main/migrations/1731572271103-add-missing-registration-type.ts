import { MigrationInterface, QueryRunner } from 'typeorm';
import { REGISTRATION_TYPE } from '../src/user/constants/registration-type.entity';
import { DB_TABLES } from '../src/config/db-tables';

export class AddMissingRegistrationType1731572271103
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            INSERT INTO ${DB_TABLES.REGISTRATION_TYPE} (id, code, "organizationId", "registrationType") 
            VALUES (${REGISTRATION_TYPE.COACH_ONBOARDING}, 'COACH_ONBOARDING', 1, 'COACH_ONBOARDING')
            ON CONFLICT (id) DO UPDATE 
            SET code = 'COACH_ONBOARDING',
                "organizationId" = 1,
                "registrationType" = 'COACH_ONBOARDING';
          `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            DELETE FROM ${DB_TABLES.REGISTRATION_TYPE} WHERE id = ${REGISTRATION_TYPE[REGISTRATION_TYPE.COACH_ONBOARDING]};
          `);
  }
}
