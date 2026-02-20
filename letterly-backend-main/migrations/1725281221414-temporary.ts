// import { MigrationInterface, QueryRunner } from 'typeorm';
// import { USER_LINK_STATUS } from '../src/user/constants/user-link-status.constant';
// import { DB_TABLES } from '../src/config/db-tables';

// export class Temporary1725281221414 implements MigrationInterface {
//   public async up(queryRunner: QueryRunner): Promise<void> {
//     await queryRunner.query(
//       `INSERT INTO public.user_link (
//         id,
//         "expirationDate",
//         "daysRemaining",
//         "createdAt",
//         "updatedAt",
//         "deletedAt",
//         "fromId",
//         "toId",
//         "userLinkTypeId",
//         "userLinkObjectTypeId",
//         "userLinkStatusId"
//       )
//       VALUES (1, '2025-01-01', 10, now(), now(), null, 1, 1, 3, 1, 1);`,
//     );

//     await queryRunner.query(
//       `INSERT INTO public.class (
//       id,
//       "className",
//       "closedAt",
//       "startAt",
//       duration,
//       "endAt",
//       closed,
//       active,
//       "createdAt",
//       "updatedAt",
//       "deletedAt",
//       "organizationId",
//       "languageId",
//       "classTypeId",
//       "largePictureId",
//       "smallPictureId",
//       "iconPictureId"
//     )
//     VALUES (1, 'Test', null, '2025-01-01', 156, '2025-01-05', false, true, now(), now(), null, 1, 1, 1, null, null, null);`,
//     );
//   }

//   public async down(queryRunner: QueryRunner): Promise<void> {}
// }
