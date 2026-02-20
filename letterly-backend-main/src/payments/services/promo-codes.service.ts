import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { UserReq } from 'src/auth/types/user-req.type';
import { PageDto } from 'src/common/dto/page.dto';
import { OrganizationDto } from 'src/organizations/dto/organization/organization.dto';
import { ApplyPromoCodeDto } from 'src/payments/dto/apply-promo-code.dto';
import { PromoCode } from 'src/payments/entities/promo-code.entity';
import { UserCourseDto } from 'src/user/dto/user-course.dto';
import { UserCourseService } from 'src/user/services/user-course/user-course.service';
import { Repository } from 'typeorm';
import { PageMetaDto } from '../../common/dto/page-meta.dto';
import { Organization } from '../../organizations/entities/organization.entity';
import { CourseDto } from '../../programs/dto/course/course.dto';
import { Course } from '../../programs/entities/course.entity';
import { CreatePromoCodeDto } from '../dto/create-promo-code.dto';
import { PromoCodeExtendedDto } from '../dto/promo-code-extended.dto';
import { PromoCodeFetchDto } from '../dto/promo-code-fetch.dto';
import { UpdatePromoCodeDto } from '../dto/update-promo-code.dto';

@Injectable()
export class PromoCodesService {
  constructor(
    @InjectRepository(PromoCode)
    private readonly promoCodeRepository: Repository<PromoCode>,
    private readonly userCourseService: UserCourseService,
  ) {}

  async applyPromoCode(
    organization: OrganizationDto,
    user: UserReq,
    applyPromoCodeDto: ApplyPromoCodeDto,
  ): Promise<PageDto<UserCourseDto>> {
    const queryBuilder = this.promoCodeRepository
      .createQueryBuilder('promoCode')
      .innerJoinAndSelect('promoCode.organization', 'organization')
      .leftJoinAndSelect('promoCode.course', 'course')
      .where('promoCode.promoCode = :code', {
        code: applyPromoCodeDto.promoCode,
      })
      .andWhere('promoCode.organization = :organizationId', {
        organizationId: organization.id,
      });

    const promoCodes = await queryBuilder.getMany();

    if (!promoCodes.length) {
      throw new BadRequestException('Promo code not found');
    }

    // Filter valid promo codes
    const validPromoCodes = promoCodes.filter(
      (promoCode) =>
        promoCode.active !== false &&
        !promoCode.deletedAt &&
        promoCode.validStartDate <= new Date() &&
        promoCode.validEndDate >= new Date(),
    );

    if (!validPromoCodes.length) {
      throw new BadRequestException(
        'This promo code is invalid. It may be expired or inactive.',
      );
    }

    // For each valid promo code that has a course, verify user has access
    const applicablePromoCodes = [];
    for (const promoCode of validPromoCodes) {
      if (promoCode.course) {
        const userCourse = await this.userCourseService.findOneByCourseId(
          organization,
          user,
          promoCode.course.id,
          false,
        );

        if (userCourse) {
          applicablePromoCodes.push(promoCode);
        }
      } else {
        applicablePromoCodes.push(promoCode);
      }
    }

    if (!applicablePromoCodes.length) {
      throw new BadRequestException(
        'No applicable promo codes found for your courses',
      );
    }

    return this.userCourseService.applyPromoCode(
      organization,
      user,
      validPromoCodes,
    );
  }

  async deletePromoCode(
    organization: OrganizationDto,
    user: UserReq,
  ): Promise<PageDto<UserCourseDto>> {
    return this.userCourseService.deletePromoCode(organization, user);
  }

  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: PromoCodeFetchDto,
  ): Promise<PageDto<PromoCodeExtendedDto>> {
    const queryBuilder = this.promoCodeRepository
      .createQueryBuilder('promoCode')
      .innerJoinAndSelect('promoCode.organization', 'organization')
      .where('promoCode.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .leftJoinAndSelect('promoCode.course', 'course')
      .orderBy('promoCode.createdAt', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    if (pageOptionsDto.search) {
      queryBuilder.andWhere('promoCode.promoCode ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    if (pageOptionsDto.courseId && pageOptionsDto.courseId.length > 0) {
      queryBuilder.andWhere('promoCode.courseId IN (:...courseIds)', {
        courseIds: pageOptionsDto.courseId,
      });
    }

    if (pageOptionsDto.active !== undefined) {
      queryBuilder.andWhere('promoCode.active = :active', {
        active: pageOptionsDto.active,
      });
    }

    if (pageOptionsDto.validStartDateFrom) {
      queryBuilder.andWhere('promoCode.validStartDate >= :validStartDateFrom', {
        validStartDateFrom: pageOptionsDto.validStartDateFrom,
      });
    }

    if (pageOptionsDto.validStartDateTo) {
      queryBuilder.andWhere('promoCode.validStartDate <= :validStartDateTo', {
        validStartDateTo: pageOptionsDto.validStartDateTo,
      });
    }

    if (pageOptionsDto.validEndDateFrom) {
      queryBuilder.andWhere('promoCode.validEndDate >= :validEndDateFrom', {
        validEndDateFrom: pageOptionsDto.validEndDateFrom,
      });
    }

    if (pageOptionsDto.validEndDateTo) {
      queryBuilder.andWhere('promoCode.validEndDate <= :validEndDateTo', {
        validEndDateTo: pageOptionsDto.validEndDateTo,
      });
    }

    if (pageOptionsDto.createdAtFrom) {
      queryBuilder.andWhere('promoCode.createdAt >= :createdAtFrom', {
        createdAtFrom: pageOptionsDto.createdAtFrom,
      });
    }

    if (pageOptionsDto.createdAtTo) {
      queryBuilder.andWhere('promoCode.createdAt <= :createdAtTo', {
        createdAtTo: pageOptionsDto.createdAtTo,
      });
    }

    if (pageOptionsDto.promoCode) {
      queryBuilder.andWhere('promoCode.promoCode = :promoCodeExact', {
        promoCodeExact: pageOptionsDto.promoCode,
      });
    }

    if (pageOptionsDto.discountValueFrom !== undefined) {
      queryBuilder.andWhere('promoCode.discountValue >= :discountValueFrom', {
        discountValueFrom: pageOptionsDto.discountValueFrom,
      });
    }

    if (pageOptionsDto.discountValueTo !== undefined) {
      queryBuilder.andWhere('promoCode.discountValue <= :discountValueTo', {
        discountValueTo: pageOptionsDto.discountValueTo,
      });
    }

    if (pageOptionsDto.discountPercentageFrom !== undefined) {
      queryBuilder.andWhere(
        'promoCode.discountPercentage >= :discountPercentageFrom',
        {
          discountPercentageFrom: pageOptionsDto.discountPercentageFrom,
        },
      );
    }

    if (pageOptionsDto.discountPercentageTo !== undefined) {
      queryBuilder.andWhere(
        'promoCode.discountPercentage <= :discountPercentageTo',
        {
          discountPercentageTo: pageOptionsDto.discountPercentageTo,
        },
      );
    }

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    return new PageDto(
      PromoCodeExtendedDto,
      plainToInstance(PromoCodeExtendedDto, entities, {
        excludeExtraneousValues: true,
      }),
      new PageMetaDto({ itemCount, pageOptionsDto }),
    );
  }

  async findOne(organization: OrganizationDto, id: number) {
    const promoCode = await this.promoCodeRepository.findOne({
      where: { organization: { id: organization.id }, id },
      relations: ['course'],
    });

    if (!promoCode) {
      throw new NotFoundException(`Promo code with ID "${id}" not found`);
    }

    return plainToInstance(PromoCodeExtendedDto, promoCode, {
      excludeExtraneousValues: true,
    });
  }

  async create(
    organization: OrganizationDto,
    createPromoCodeDto: CreatePromoCodeDto,
  ) {
    if (
      await this.promoCodeRepository.findOne({
        where: {
          organization: { id: organization.id },
          promoCode: createPromoCodeDto.promoCode,
        },
      })
    ) {
      throw new BadRequestException('Promo code already exists');
    }

    const promoCode = new PromoCode();

    promoCode.organization = { id: organization.id } as Organization;

    if (createPromoCodeDto.course) {
      promoCode.course = {
        id: createPromoCodeDto.course,
      } as Course;
    }

    promoCode.promoCode = createPromoCodeDto.promoCode;
    promoCode.discountValue = createPromoCodeDto.discountValue;
    promoCode.discountPercentage = createPromoCodeDto.discountPercentage;

    promoCode.active = createPromoCodeDto.active;
    promoCode.validStartDate = createPromoCodeDto.validStartDate;
    promoCode.validEndDate = createPromoCodeDto.validEndDate;

    return plainToInstance(
      PromoCodeExtendedDto,
      await this.promoCodeRepository.save(promoCode),
      { excludeExtraneousValues: true },
    );
  }

  async update(
    organization: OrganizationDto,
    id: number,
    updatePromoCodeDto: UpdatePromoCodeDto,
  ) {
    const promoCode = await this.findOne(organization, id);

    if (updatePromoCodeDto.promoCode) {
      if (
        await this.promoCodeRepository.findOne({
          where: {
            organization: { id: organization.id },
            promoCode: updatePromoCodeDto.promoCode,
          },
        })
      ) {
        throw new BadRequestException('Promo code already exists');
      }

      promoCode.promoCode = updatePromoCodeDto.promoCode;
    }

    if (updatePromoCodeDto.course !== undefined) {
      promoCode.course = updatePromoCodeDto.course
        ? ({ id: updatePromoCodeDto.course } as CourseDto)
        : null;
    }

    if (updatePromoCodeDto.discountValue !== undefined) {
      promoCode.discountValue = updatePromoCodeDto.discountValue
        ? updatePromoCodeDto.discountValue
        : null;
    }

    if (updatePromoCodeDto.discountPercentage !== undefined) {
      promoCode.discountPercentage = updatePromoCodeDto.discountPercentage
        ? updatePromoCodeDto.discountPercentage
        : null;
    }

    if (updatePromoCodeDto.validStartDate) {
      promoCode.validStartDate = updatePromoCodeDto.validStartDate;
    }

    if (updatePromoCodeDto.validEndDate) {
      promoCode.validEndDate = updatePromoCodeDto.validEndDate;
    }

    if (updatePromoCodeDto.active) {
      promoCode.active = updatePromoCodeDto.active;
    }

    return plainToInstance(
      PromoCodeExtendedDto,
      await this.promoCodeRepository.save(promoCode),
      { excludeExtraneousValues: true },
    );
  }

  async remove(id: number) {
    const data = await this.promoCodeRepository.softDelete(id);

    if (data.affected === 0) {
      throw new NotFoundException('Promo code not found or already deleted');
    }
  }
}
