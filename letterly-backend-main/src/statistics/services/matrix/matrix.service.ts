import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { addDays, differenceInDays, endOfDay, startOfDay } from 'date-fns';
import { KnowledgePointClassification } from 'src/assignments/entities/knowledge-point-classification.entity';
import { KnowledgePoint } from 'src/assignments/entities/knowledge-point.entity';
import { ClassTopic } from 'src/classes/entities/class-topic.entity';
import { ColorBand } from 'src/common/entities/color-band.entity';
import { LanguageContext } from 'src/languages/services/language-context.service';
import { OrganizationDto } from 'src/organizations/dto/organization/organization.dto';
import { Organization } from 'src/organizations/entities/organization.entity';
import { AggregatedMatrixDto } from 'src/statistics/dto/matrix.dto';
import { TimedStudentStatisticSearchDto } from 'src/statistics/dto/timed-student-statistic-search.dto';
import { Matrix } from 'src/statistics/entities/matrix.entity';
import {
  MatrixDivision,
  MatrixDivisionKnowledgePoint,
} from 'src/statistics/types/matrix-division.type';
import { User } from 'src/user/entities/user.entity';
import { MoreThanOrEqual, Repository } from 'typeorm';

@Injectable()
export class MatrixService {
  private static readonly AVERAGE_RANGE_DAYS = 90;
  private static readonly DULLED_DAYS = 90;

  private colorBands: ColorBand[];

  constructor(
    @InjectRepository(Matrix)
    private matrixRepository: Repository<Matrix>,
    @InjectRepository(KnowledgePoint)
    private knowledgePointRepository: Repository<KnowledgePoint>,
    @InjectRepository(ColorBand)
    private colorBandRepository: Repository<ColorBand>,
    private readonly languageContext: LanguageContext,
  ) {
    this.initializeColorBands();
  }

  private async initializeColorBands() {
    try {
      this.colorBands = await this.colorBandRepository.find({
        order: { from: 'ASC' },
      });
    } catch {
      this.colorBands = [];
      console.warn(
        '[MatrixService] color_band table missing or inaccessible. Run migrations. Using fallback colors.',
      );
    }
  }

  private getColorBandForPercentage(
    percentage: number | null,
  ): ColorBand | null {
    if (percentage === null) {
      return null;
    }

    // New color scheme (LA-744):
    // 0% = #e5e7eb (gray) - handled separately in getKnowledgePointDivision
    // 1-39% = #ff4250 (red)
    // 40-59% = #ff751f (orange)
    // 60-74% = #fabe38 (yellow)
    // 75-89% = #dbf670 (light green)
    // 90-100% = #35c759 (green)

    // Try to find matching color band from database first
    for (const band of this.colorBands) {
      if (percentage >= band.from && percentage <= band.to) {
        return band;
      }
    }

    // If no match in database, return a ColorBand-like object with new colors
    // This ensures backward compatibility while using new color scheme
    if (percentage >= 1 && percentage <= 39) {
      return {
        id: null,
        code: 'red',
        textColor: '#ffffff',
        boxColor: '#ff4250',
        from: 1,
        to: 39,
        number: 1,
      } as ColorBand;
    } else if (percentage >= 40 && percentage <= 59) {
      return {
        id: null,
        code: 'orange',
        textColor: '#ffffff',
        boxColor: '#ff751f',
        from: 40,
        to: 59,
        number: 2,
      } as ColorBand;
    } else if (percentage >= 60 && percentage <= 74) {
      return {
        id: null,
        code: 'yellow',
        textColor: '#000000',
        boxColor: '#fabe38',
        from: 60,
        to: 74,
        number: 3,
      } as ColorBand;
    } else if (percentage >= 75 && percentage <= 89) {
      return {
        id: null,
        code: 'light-green',
        textColor: '#000000',
        boxColor: '#dbf670',
        from: 75,
        to: 89,
        number: 4,
      } as ColorBand;
    } else if (percentage >= 90 && percentage <= 100) {
      return {
        id: null,
        code: 'green',
        textColor: '#ffffff',
        boxColor: '#35c759',
        from: 90,
        to: 100,
        number: 5,
      } as ColorBand;
    }

    return null;
  }

  async getAggregatedMatrix(
    organization: OrganizationDto,
    studentIds: number[],
    classTopicIds: number[],
    query?: TimedStudentStatisticSearchDto,
  ): Promise<AggregatedMatrixDto> {
    const divisions = this.getDivisions(query);
    const knowledgePoints = await this.getKnowledgePoints();

    const matrixData = await Promise.all(
      divisions.map(async (division) => {
        const divisionMatrix = await Promise.all(
          knowledgePoints.map((knowledgePoint) => {
            return this.getKnowledgePointDivision(
              division,
              knowledgePoint,
              organization,
              studentIds,
              classTopicIds,
            );
          }),
        );

        const classificationGrouped = divisionMatrix.reduce((acc, item) => {
          if (!acc[item.classificationGroupId]) {
            acc[item.classificationGroupId] = {
              classificationGroupId: item.classificationGroupId,
              knowledgePoints: [],
            };
          }

          const { classificationGroupId, ...knowledgePoint } = item;
          acc[classificationGroupId].knowledgePoints.push(knowledgePoint);

          return acc;
        }, {});

        return {
          matrix: Object.values(classificationGrouped),
          startDate: division.dateFrom,
          endDate: division.dateTo,
        };
      }),
    );

    return plainToInstance(
      AggregatedMatrixDto,
      {
        classificationGroups:
          await this.getKnowledgePointClassifications(knowledgePoints),
        divisions: matrixData,
      },
      { excludeExtraneousValues: true },
    );
  }

  private async getKnowledgePoints(): Promise<KnowledgePoint[]> {
    return await this.knowledgePointRepository
      .createQueryBuilder('kp')
      .innerJoinAndSelect('kp.knowledgePointClassification', 'c')
      .where('kp.languageId = :languageId', {
        languageId: this.languageContext.getID(),
      })
      .getMany();
  }

  private async getKnowledgePointClassifications(
    knowledgePoints: KnowledgePoint[],
  ): Promise<KnowledgePointClassification[]> {
    const knowledgePointClassifications = {};

    for (const knowledgePoint of knowledgePoints) {
      const {
        knowledgePointClassification: {
          id: classificationGroupId,
          knowledgePointClassificationName: classificationGroupName,
        },
      } = knowledgePoint;

      if (!knowledgePointClassifications[classificationGroupId]) {
        knowledgePointClassifications[classificationGroupId] = {
          classificationGroupId: +classificationGroupId,
          classificationGroupName: classificationGroupName,
          knowledgePoints: [],
        };
      }

      knowledgePointClassifications[classificationGroupId].knowledgePoints.push(
        {
          knowledgePointId: +knowledgePoint.id,
          knowledgePointName: knowledgePoint.knowledgePointName,
        },
      );
    }

    return Object.values(knowledgePointClassifications);
  }

  private getDivisions(
    query: TimedStudentStatisticSearchDto,
  ): MatrixDivision[] {
    const startDay = endOfDay(query.dateFrom);
    const endDay = endOfDay(query.dateTo);

    const totalDays = differenceInDays(endDay, startDay) + 1;
    const maxDivisions = 8;
    const daysPerDivision = Math.max(1, Math.ceil(totalDays / maxDivisions));

    const divisions: MatrixDivision[] = [];
    let currentStartDate = startDay;

    while (currentStartDate <= endDay) {
      const currentEndDate = addDays(currentStartDate, daysPerDivision - 1);

      divisions.push({
        dateFrom: currentStartDate,
        dateTo: currentEndDate > endDay ? endDay : currentEndDate,
      });

      currentStartDate = addDays(currentEndDate, 1);
    }

    return divisions;
  }

  private async getKnowledgePointDivision(
    division: MatrixDivision,
    knowledgePoint: KnowledgePoint,
    organization: OrganizationDto,
    studentIds: number[],
    classTopicIds: number[],
  ): Promise<MatrixDivisionKnowledgePoint> {
    const ninetyDaysAgo = addDays(
      division.dateTo,
      -MatrixService.AVERAGE_RANGE_DAYS,
    );

    // Get the latest grade for this week (division.dateFrom to division.dateTo)
    const weekGrade = await this.matrixRepository
      .createQueryBuilder('matrix')
      .where('matrix.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('matrix.classTopicId IN (:...classTopicIds)', {
        classTopicIds: classTopicIds.length ? classTopicIds : [null],
      })
      .andWhere('matrix.studentId IN (:...studentIds)', {
        studentIds: studentIds.length ? studentIds : [null],
      })
      .andWhere('matrix.knowledgePointId = :knowledgePointId', {
        knowledgePointId: knowledgePoint.id,
      })
      .andWhere('matrix.createdAt >= :weekStart', {
        weekStart: division.dateFrom,
      })
      .andWhere('matrix.createdAt <= :weekEnd', {
        weekEnd: division.dateTo,
      })
      .orderBy('matrix.updatedAt', 'DESC')
      .getOne();

    // Get the latest grade within 90 days (but not in this week - exclude division.dateFrom to division.dateTo)
    const ninetyDaysGrade = await this.matrixRepository
      .createQueryBuilder('matrix')
      .where('matrix.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('matrix.classTopicId IN (:...classTopicIds)', {
        classTopicIds: classTopicIds.length ? classTopicIds : [null],
      })
      .andWhere('matrix.studentId IN (:...studentIds)', {
        studentIds: studentIds.length ? studentIds : [null],
      })
      .andWhere('matrix.knowledgePointId = :knowledgePointId', {
        knowledgePointId: knowledgePoint.id,
      })
      .andWhere('matrix.createdAt >= :ninetyDaysAgo', {
        ninetyDaysAgo: ninetyDaysAgo,
      })
      .andWhere('matrix.createdAt < :weekStart', {
        weekStart: division.dateFrom,
      })
      .orderBy('matrix.updatedAt', 'DESC')
      .getOne();

    // If no grade found in division or 90 days before, get the latest grade regardless of date
    // This ensures we show knowledge points even if they were created outside the division range
    const latestGrade =
      !weekGrade && !ninetyDaysGrade
        ? await this.matrixRepository
          .createQueryBuilder('matrix')
          .where('matrix.organizationId = :organizationId', {
            organizationId: organization.id,
          })
          .andWhere('matrix.classTopicId IN (:...classTopicIds)', {
            classTopicIds: classTopicIds.length ? classTopicIds : [null],
          })
          .andWhere('matrix.studentId IN (:...studentIds)', {
            studentIds: studentIds.length ? studentIds : [null],
          })
          .andWhere('matrix.knowledgePointId = :knowledgePointId', {
            knowledgePointId: knowledgePoint.id,
          })
          .orderBy('matrix.updatedAt', 'DESC')
          .getOne()
        : null;

    // Determine which grade to use based on priority:
    // 1. If graded in this week, use that (overrides history) - Full color, no opacity
    // 2. If graded within 90 days (but not this week), use that with 30% opacity
    // 3. If latest grade exists but is older than 90 days, revert to gray (#e5e7eb)
    // 4. Otherwise, no grade (null) - Gray (#e5e7eb)
    let percentage: number | null = null;
    let lastPracticed: Date | undefined = undefined;
    let isDulled = false;

    if (weekGrade) {
      // Graded in this week - use original color, no opacity
      percentage = weekGrade.percentage;
      lastPracticed = weekGrade.updatedAt;
      isDulled = false;
    } else if (ninetyDaysGrade) {
      // Graded within 90 days but not this week - use 30% opacity
      percentage = ninetyDaysGrade.percentage;
      lastPracticed = ninetyDaysGrade.updatedAt;
      isDulled = true;
    } else if (latestGrade) {
      // Check if latest grade is older than 90 days
      const daysSinceLastPracticed = differenceInDays(division.dateTo, latestGrade.updatedAt);
      
      if (daysSinceLastPracticed > MatrixService.DULLED_DAYS) {
        // More than 90 days ago - revert to gray (#e5e7eb)
        return {
          knowledgePointId: +knowledgePoint.id,
          classificationGroupId: +knowledgePoint.knowledgePointClassification.id,
          percentage: null,
          textColor: '#6b7280', // gray text
          boxColor: '#e5e7eb', // gray background
          dulled: false,
          lastPracticed: latestGrade.updatedAt,
        };
      } else {
        // Within 90 days but outside division range - use 30% opacity
        percentage = latestGrade.percentage;
        lastPracticed = latestGrade.updatedAt;
        isDulled = true;
      }
    }

    // If percentage is 0%, set to gray (#e5e7eb) instead of red
    if (percentage === 0) {
      return {
        knowledgePointId: +knowledgePoint.id,
        classificationGroupId: +knowledgePoint.knowledgePointClassification.id,
        percentage: 0,
        textColor: '#6b7280', // gray text
        boxColor: '#e5e7eb', // gray background
        dulled: false,
        lastPracticed: lastPracticed,
      };
    }

    const color = this.getColorBandForPercentage(percentage);

    return {
      knowledgePointId: +knowledgePoint.id,
      classificationGroupId: +knowledgePoint.knowledgePointClassification.id,
      percentage: percentage === null ? null : Math.round(percentage),
      textColor: color?.textColor,
      boxColor: color?.boxColor,
      dulled: isDulled,
      lastPracticed: lastPracticed,
    };
  }

  async createOrUpdateMatrix(
    organization: Organization,
    user: User,
    classTopic: ClassTopic,
    knowledgePoint: KnowledgePoint,
    percentage: number,
  ) {
    const matrix = await this.matrixRepository.findOne({
      where: {
        student: { id: user.id },
        organization: { id: organization.id },
        classTopic: { id: classTopic.id },
        knowledgePoint: { id: knowledgePoint.id },
        createdAt: MoreThanOrEqual(startOfDay(new Date())),
      },
    });

    if (!matrix) {
      return await this.matrixRepository.save({
        student: { id: user.id },
        organization: { id: organization.id },
        classTopic: { id: classTopic.id },
        knowledgePoint: { id: knowledgePoint.id },
        createdAt: startOfDay(new Date()),
        percentage: percentage,
        colorBand: { id: this.getColorBandForPercentage(percentage)?.id },
      });
    }

    return await this.matrixRepository.save({
      ...matrix,
      updatedAt: new Date(),
      percentage: percentage,
      colorBand: { id: this.getColorBandForPercentage(percentage)?.id },
    });
  }
}
