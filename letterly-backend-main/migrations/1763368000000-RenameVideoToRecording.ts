import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class RenameVideoToRecording1763368000000 implements MigrationInterface {
  name = 'RenameVideoToRecording1763368000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Update assignment_type table: rename VIDEO to RECORDING
    // Update both 'code' and 'assignmentType' columns
    console.log('📝 Renaming VIDEO assignment type to RECORDING');
    
    await queryRunner.query(
      `UPDATE ${DB_TABLES.ASSIGNMENT_TYPE} 
       SET code = 'RECORDING', "assignmentType" = 'RECORDING' 
       WHERE code = 'VIDEO' AND "assignmentType" = 'VIDEO'`,
    );
    
    console.log('✅ VIDEO assignment type renamed to RECORDING');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Revert: rename RECORDING back to VIDEO
    console.log('📝 Reverting RECORDING assignment type back to VIDEO');
    
    await queryRunner.query(
      `UPDATE ${DB_TABLES.ASSIGNMENT_TYPE} 
       SET code = 'VIDEO', "assignmentType" = 'VIDEO' 
       WHERE code = 'RECORDING' AND "assignmentType" = 'RECORDING'`,
    );
    
    console.log('✅ RECORDING assignment type reverted to VIDEO');
  }
}

