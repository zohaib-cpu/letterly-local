import { Injectable, NotFoundException, Inject, forwardRef } from '@nestjs/common';
import { Repository, DataSource } from 'typeorm';
import { Program } from '../entities/program.entity';
import { InjectRepository, InjectDataSource } from '@nestjs/typeorm';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { plainToInstance } from 'class-transformer';
import { PageDto } from '../../common/dto/page.dto';
import { PageMetaDto } from '../../common/dto/page-meta.dto';
import { ProgramDto } from '../dto/program/program.dto';
import { CreateProgramDto } from '../dto/program/create-program.dto';
import { Language } from '../../languages/entities/language.entity';
import { Organization } from '../../organizations/entities/organization.entity';
import { LanguageContext } from '../../languages/services/language-context.service';
import { UpdateProgramDto } from '../dto/program/update-program.dto';
import { ProgramSearchDto } from '../dto/program/program-search.dto';
import { ClassService } from '../../classes/services/classes.service';
import { DB_TABLES } from '../../config/db-tables';
import { ClassCourse } from '../entities/class-course.entity';
@Injectable()
export class ProgramsService {
  constructor(
    @InjectRepository(Program)
    private readonly programRepository: Repository<Program>,
    private readonly languageContext: LanguageContext,
    @Inject(forwardRef(() => ClassService))
    private readonly classService: ClassService,
    @InjectDataSource()
    private readonly dataSource: DataSource,
    @InjectRepository(ClassCourse)
    private readonly classCourseRepository: Repository<ClassCourse>,
  ) {}

  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: ProgramSearchDto,
  ) {
    const queryBuilder = this.programRepository
      .createQueryBuilder('program')
      .innerJoinAndSelect('program.organization', 'organization')
      .innerJoinAndSelect('program.language', 'language')
      .leftJoinAndSelect('program.courses', 'courses')
      .where('program.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .orderBy('program.order', pageOptionsDto.order)
      .addOrderBy('program.programName', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    if (pageOptionsDto.search) {
      queryBuilder.andWhere('program.programName ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    if (pageOptionsDto.languageId) {
      if (Array.isArray(pageOptionsDto.languageId)) {
        queryBuilder.andWhere('program.languageId IN (:...languageIds)', {
          languageIds: pageOptionsDto.languageId,
        });
      } else {
        queryBuilder.andWhere('program.languageId = :languageId', {
          languageId: pageOptionsDto.languageId,
        });
      }
    }

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    return new PageDto(
      ProgramDto,
      plainToInstance(ProgramDto, entities, { excludeExtraneousValues: true }),
      new PageMetaDto({ itemCount, pageOptionsDto }),
    );
  }

  async findOne(organization: OrganizationDto, id: number) {
    const program = await this.programRepository.findOne({
      where: { organization: { id: organization.id }, id },
      relations: ['language', 'organization', 'courses'],
    });

    if (!program) {
      throw new NotFoundException(`Program with ID "${id}" not found`);
    }

    return plainToInstance(ProgramDto, program, {
      excludeExtraneousValues: true,
    });
  }

  async create(
    organization: OrganizationDto,
    createProgramDto: CreateProgramDto,
  ) {
    const program = new Program();

    program.organization = { id: organization.id } as Organization;

    program.language = {
      id: createProgramDto.languageId || this.languageContext.getLanguage().id,
    } as Language;

    program.programName = createProgramDto.programName;
    program.costUSD = createProgramDto.costUSD;

    program.subscription = createProgramDto.subscription;
    program.subscriptionFrom = createProgramDto.subscriptionFrom;
    program.subscriptionTo = createProgramDto.subscriptionTo;

    program.order = createProgramDto.order;

    return plainToInstance(
      ProgramDto,
      await this.programRepository.save(program),
      { excludeExtraneousValues: true },
    );
  }

  async update(
    organization: OrganizationDto,
    id: number,
    updateProgramDto: UpdateProgramDto,
  ) {
    // First find the actual entity, not just the DTO
    const programEntity = await this.programRepository.findOne({
      where: { organization: { id: organization.id }, id },
      relations: ['language', 'organization'],
    });

    if (!programEntity) {
      throw new NotFoundException(`Program with ID "${id}" not found`);
    }

    if (updateProgramDto.programName) {
      programEntity.programName = updateProgramDto.programName;
    }

    if (updateProgramDto.costUSD) {
      programEntity.costUSD = updateProgramDto.costUSD;
    }

    const subscriptionChanged =
      updateProgramDto.subscription !== undefined &&
      programEntity.subscription !== updateProgramDto.subscription;

    if (updateProgramDto.subscription !== undefined) {
      programEntity.subscription = updateProgramDto.subscription;
    }

    if (updateProgramDto.subscriptionFrom) {
      programEntity.subscriptionFrom = updateProgramDto.subscriptionFrom;
    }

    if (updateProgramDto.subscriptionTo) {
      programEntity.subscriptionTo = updateProgramDto.subscriptionTo;
    }

    if (updateProgramDto.order) {
      programEntity.order = updateProgramDto.order;
    }

    const savedProgram = await this.programRepository.save(programEntity);

    // If subscription status changed, recalculate isSubscriptionProgram for all linked classes
    if (subscriptionChanged) {
      await this.recalculateClassesSubscriptionStatus(
        organization,
        savedProgram.id,
      );
    }

    return plainToInstance(ProgramDto, savedProgram, {
      excludeExtraneousValues: true,
    });
  }

  async remove(id: number) {
    const data = await this.programRepository.softDelete(id);

    if (data.affected === 0) {
      throw new NotFoundException('Program not found');
    }
  }

  async getProgramsCount(organization?: OrganizationDto): Promise<number> {
    if (organization) {
      return await this.programRepository.count({
        where: { organization: { id: organization.id } },
      });
    }

    return await this.programRepository.count();
  }

  /**
   * Recalculate isSubscriptionProgram for all classes linked to courses in a program
   */
  private async recalculateClassesSubscriptionStatus(
    organization: OrganizationDto,
    programId: number,
  ): Promise<void> {
    // Find all class IDs linked to courses in this program
    const results = await this.classCourseRepository
      .createQueryBuilder('cc')
      .innerJoin('cc.course', 'course')
      .innerJoin('course.program', 'program')
      .select('DISTINCT cc.class', 'classId')
      .where('program.id = :programId', { programId })
      .andWhere('cc.organization = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('course.deletedAt IS NULL')
      .andWhere('cc.deletedAt IS NULL')
      .getRawMany();

    const classIds = results
      .map((row) => Number(row.classId))
      .filter((id) => id && !isNaN(id));

    // Recalculate subscription status for each class
    for (const classId of classIds) {
      await this.classService.updateClassSubscriptionStatus(
        classId,
        organization,
      );
    }
  }
}
