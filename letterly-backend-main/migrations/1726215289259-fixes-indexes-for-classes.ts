import { MigrationInterface, QueryRunner } from 'typeorm';

export class FixesIndexesForClasses1726215289259 implements MigrationInterface {
  name = 'FixesIndexesForClasses1726215289259';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_0f496f31bb16f2082c96f40fc3"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "FK_16dd1ed9745ef21a557894468a4"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "FK_8048e1e5fbd64f8c526e6fc6486"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "FK_de6d6403319e169b45ca2a68999"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "FK_ff52bc34d294ecb9b46fa5f7db5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "REL_16dd1ed9745ef21a557894468a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "REL_8048e1e5fbd64f8c526e6fc648"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "REL_de6d6403319e169b45ca2a6899"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "REL_ff52bc34d294ecb9b46fa5f7db"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "FK_16dd1ed9745ef21a557894468a4" FOREIGN KEY ("classTypeId") REFERENCES "class_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "FK_8048e1e5fbd64f8c526e6fc6486" FOREIGN KEY ("largePictureId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "FK_de6d6403319e169b45ca2a68999" FOREIGN KEY ("smallPictureId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "FK_ff52bc34d294ecb9b46fa5f7db5" FOREIGN KEY ("iconPictureId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "FK_ff52bc34d294ecb9b46fa5f7db5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "FK_de6d6403319e169b45ca2a68999"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "FK_8048e1e5fbd64f8c526e6fc6486"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP CONSTRAINT "FK_16dd1ed9745ef21a557894468a4"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "REL_ff52bc34d294ecb9b46fa5f7db" UNIQUE ("iconPictureId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "REL_de6d6403319e169b45ca2a6899" UNIQUE ("smallPictureId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "REL_8048e1e5fbd64f8c526e6fc648" UNIQUE ("largePictureId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "REL_16dd1ed9745ef21a557894468a" UNIQUE ("classTypeId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "FK_ff52bc34d294ecb9b46fa5f7db5" FOREIGN KEY ("iconPictureId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "FK_de6d6403319e169b45ca2a68999" FOREIGN KEY ("smallPictureId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "FK_8048e1e5fbd64f8c526e6fc6486" FOREIGN KEY ("largePictureId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" ADD CONSTRAINT "FK_16dd1ed9745ef21a557894468a4" FOREIGN KEY ("classTypeId") REFERENCES "class_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_0f496f31bb16f2082c96f40fc3" ON "class_topic" ("organizationId", "classId") WHERE ("deletedAt" IS NULL)`,
    );
  }
}
