import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../../entities/user.entity';
import { UserEmail } from '../../entities/user-email.entity';
import { UserPhone } from '../../entities/user-phone.entity';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { CreateUserGuardianDto } from '../../dto/create-user-guardian.dto';
import { USER_TYPE } from '../../constants/user-type.constant';
import { UpdateUserGuardianDto } from '../../dto/update-user-guardian.dto';
import { UserLinkService } from '../user-link/user-link.service';
import { USER_LINK_STATUS } from '../../constants/user-link-status.constant';
import { USER_LINK_OBJECT_TYPE } from '../../constants/user-link-object-type.constant';
import { USER_LINK_TYPE } from '../../constants/user-link-type.constant';
import { UserGuardianDto } from '../../dto/guardian.dto';
import { plainToInstance } from 'class-transformer';
import { StatusDto } from '../../../common/dto/status.dto';
import { USER_LINK_TYPE_PARENT_GUARDIAN } from '../../constants/user-link-type.constant';

@Injectable()
export class UserGuardianService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly userLinkService: UserLinkService,
  ) {}

  async findOne(id: number, studentId: number): Promise<UserGuardianDto> {
    const queryBuilder = this.userRepository.createQueryBuilder('guardian');

    queryBuilder
      .leftJoinAndSelect('guardian.userType', 'userType')
      .leftJoinAndSelect('guardian.userEmail', 'userEmail')
      .leftJoinAndSelect('guardian.userPhone', 'userPhone')
      .leftJoinAndSelect('guardian.city', 'city')
      .leftJoinAndSelect('guardian.country', 'country')
      .leftJoinAndSelect('guardian.stateProvince', 'stateProvince')
      .leftJoinAndSelect('guardian.postalCode', 'postalCode')
      .leftJoinAndSelect('guardian.household', 'household')
      .innerJoinAndSelect(
        'user_link',
        'userLink',
        'userLink.toId = guardian.id AND userLink.userLinkType.id IN (:...userLinkTypeIds) AND userLink.fromId = :studentId',
        {
          userLinkTypeIds: Object.values(USER_LINK_TYPE_PARENT_GUARDIAN),
          studentId,
        },
      )
      .innerJoinAndSelect('userLink.userLinkType', 'userLinkType')
      .andWhere('guardian.id = :id', { id });

    const user = await queryBuilder.getOne();

    if (!user) {
      throw new NotFoundException(`Guardian with ID "${id}" not found`);
    }

    return plainToInstance(UserGuardianDto, user, {
      excludeExtraneousValues: true,
    });
  }

  async findAll(studentId: number): Promise<UserGuardianDto[]> {
    const guardiansId = await this.userLinkService.getGuardiansId(
      studentId,
      false,
    );

    const query = this.userRepository
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.userType', 'userType')
      .leftJoinAndSelect('user.userEmail', 'userEmail')
      .leftJoinAndSelect('user.userPhone', 'userPhone')
      .leftJoinAndSelect('user.city', 'city')
      .leftJoinAndSelect('user.country', 'country')
      .leftJoinAndSelect('user.stateProvince', 'stateProvince')
      .leftJoinAndSelect('user.postalCode', 'postalCode')

      .andWhere('userType.id IN (:...typeIds)', {
        typeIds: [USER_TYPE.GUARDIAN, USER_TYPE.PARENT],
      });

    query.andWhere('user.id IN (:...ids)', {
      ids: Object.values(guardiansId).length
        ? Object.values(guardiansId).map((item: { toId: number }) => item.toId)
        : [0],
    });

    const guardians = await query.getMany();
    const output = [];

    for await (const guardian of guardians) {
      output.push({
        ...guardian,
        userLinkType: guardiansId[guardian.id].userLinkType,
      });
    }

    return plainToInstance(UserGuardianDto, output, {
      excludeExtraneousValues: true,
    });
  }

  async create(
    organization: OrganizationDto | null = null,
    studentId: number,
    createUserGuardianDto: CreateUserGuardianDto,
  ) {
    const limit = await this.findAll(studentId);

    if (limit.length >= 2) {
      throw new BadRequestException('Guardian limit reached');
    }

    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const userEmail = queryRunner.manager.create(UserEmail, {
        email: createUserGuardianDto.userEmail,
        validated: true,
      });

      const savedUserEmail = await queryRunner.manager.save(
        UserEmail,
        userEmail,
      );

      let savedUserPhone = undefined;

      if (createUserGuardianDto.userPhone) {
        const userPhone = queryRunner.manager.create(UserPhone, {
          phoneNumber: createUserGuardianDto.userPhone,
          validated: true,
        });

        savedUserPhone = await queryRunner.manager.save(UserPhone, userPhone);
      }

      const user = queryRunner.manager.create(User, {
        cognitoId: 'unauthorized-user' + Math.random(),
        cognitoUsername: 'unauthorized-user' + Math.random(),
        organization: organization ? { id: organization.id } : null,
        userType: { id: USER_TYPE.GUARDIAN },
        firstName: createUserGuardianDto.firstName,
        lastName: createUserGuardianDto.lastName,
        address1: createUserGuardianDto.address1,
        city: { id: createUserGuardianDto.city },
        country: { id: createUserGuardianDto.country },
        stateProvince: { id: createUserGuardianDto.stateProvince },
        postalCode: { id: createUserGuardianDto.postalCode },
        userEmail: savedUserEmail,
        userPhone: savedUserPhone,
      });

      const userSaved = await queryRunner.manager.save(user);

      await this.userLinkService.create(queryRunner, {
        fromId: studentId,
        toId: userSaved.id,
        userLinkType: USER_LINK_TYPE.STUDENT_GUARDIAN,
        userLinkObjectType: USER_LINK_OBJECT_TYPE.USER,
        userLinkStatus: USER_LINK_STATUS.ACTIVE,
      });

      if (createUserGuardianDto.primaryContactUser === true) {
        await queryRunner.manager.update(User, studentId, {
          primaryContactUser: { id: userSaved.id },
        });
      }

      await queryRunner.commitTransaction();

      return plainToInstance(UserGuardianDto, userSaved, {
        excludeExtraneousValues: true,
      });
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async update(
    studentId: number,
    guardianId: number,
    updateUserGuardianDto: UpdateUserGuardianDto,
  ): Promise<UserGuardianDto> {
    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const guardian = await this.findOne(guardianId, studentId);

      if (!guardian) {
        throw new NotFoundException(
          `Guardian with ID "${guardianId}" not found`,
        );
      }

      if (!(await this.canUpdateOrRemoveGuardian(studentId, guardian.id))) {
        throw new BadRequestException('Guardian cannot be updated');
      }

      if (updateUserGuardianDto.primaryContactUser === true) {
        await queryRunner.manager.update(User, studentId, {
          primaryContactUser: { id: guardianId },
        });
      }

      if (updateUserGuardianDto.userEmail) {
        await queryRunner.manager.update(
          UserEmail,
          { id: guardian.userEmail.id },
          {
            email: updateUserGuardianDto.userEmail,
            validated: true,
          },
        );
      }

      if (updateUserGuardianDto.userPhone) {
        await queryRunner.manager.update(
          UserPhone,
          { id: guardian.userPhone.id },
          {
            phoneNumber: updateUserGuardianDto.userPhone,
            validated: true,
          },
        );
      }

      delete updateUserGuardianDto.primaryContactUser;
      delete updateUserGuardianDto.userEmail;
      delete updateUserGuardianDto.userPhone;

      Object.assign(guardian, updateUserGuardianDto);

      await this.userRepository.save(guardian);

      await queryRunner.commitTransaction();

      return plainToInstance(UserGuardianDto, guardian, {
        excludeExtraneousValues: true,
      });
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async delete(studentId: number, guardianId: number) {
    const user = await this.userRepository.findOne({
      where: { id: guardianId },
    });

    if (!(await this.canUpdateOrRemoveGuardian(studentId, guardianId))) {
      throw new BadRequestException('Guardian cannot be removed');
    }

    if (!user) {
      throw new NotFoundException(`Guardian with ID "${guardianId}" not found`);
    }

    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const guardianKey = Object.entries(
        await this.userLinkService.getGuardiansId(studentId),
      ).find(([, value]) => Number(value) === Number(guardianId))?.[0];

      // Cleanup primary contact user
      await this.userRepository.update(studentId, {
        primaryContactUser: null,
      });

      // Remove links
      await this.userLinkService.delete(queryRunner, Number(guardianKey));

      // Remove user
      const data = await queryRunner.manager.delete(User, user.id);

      if (data.affected === 0) {
        throw new NotFoundException(
          `Guardian with ID "${guardianId}" not found`,
        );
      }

      await queryRunner.commitTransaction();
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }

    return { status: true } as StatusDto;
  }

  async canUpdateOrRemoveGuardian(studentId: number, guardianId: number) {
    const guardians = await this.userLinkService.getGuardiansId(studentId);

    return Object.values(guardians).map(Number).includes(Number(guardianId));
  }
}
