import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class StateProvince1724309415420 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (1, 'NY', 'New York', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (2, 'CA', 'California', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (3, 'IL', 'Illinois', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (4, 'FL', 'Florida', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (5, 'TX', 'Texas', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (6, 'PA', 'Pennsylvania', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (7, 'GA', 'Georgia', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (8, 'DC', 'District of Columbia', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (9, 'MA', 'Massachusetts', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (10, 'AZ', 'Arizona', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (11, 'WA', 'Washington', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (12, 'MI', 'Michigan', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (13, 'MN', 'Minnesota', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (14, 'CO', 'Colorado', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (15, 'MD', 'Maryland', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (16, 'NV', 'Nevada', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (17, 'OR', 'Oregon', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (18, 'MO', 'Missouri', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (19, 'OH', 'Ohio', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (20, 'IN', 'Indiana', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (21, 'NC', 'North Carolina', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (22, 'VA', 'Virginia', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (23, 'WI', 'Wisconsin', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (24, 'RI', 'Rhode Island', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (25, 'UT', 'Utah', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (26, 'TN', 'Tennessee', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (27, 'LA', 'Louisiana', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (28, 'KY', 'Kentucky', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (29, 'OK', 'Oklahoma', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (30, 'CT', 'Connecticut', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (31, 'NE', 'Nebraska', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (32, 'HI', 'Hawaii', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (33, 'NM', 'New Mexico', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (34, 'AL', 'Alabama', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (35, 'SC', 'South Carolina', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (36, 'KS', 'Kansas', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (37, 'IA', 'Iowa', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (38, 'AR', 'Arkansas', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (39, 'ID', 'Idaho', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (40, 'MS', 'Mississippi', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (41, 'PR', 'Puerto Rico', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (42, 'NJ', 'New Jersey', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (43, 'AK', 'Alaska', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (44, 'NH', 'New Hampshire', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (45, 'ND', 'North Dakota', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (46, 'ME', 'Maine', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (47, 'SD', 'South Dakota', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (48, 'WV', 'West Virginia', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (49, 'MT', 'Montana', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (50, 'DE', 'Delaware', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (51, 'VT', 'Vermont', 1);
INSERT INTO public.${DB_TABLES.STATE_PROVINCE} (id, code, "stateName", "countryId") VALUES (52, 'WY', 'Wyoming', 1);
      `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
