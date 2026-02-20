import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { endOfDay, startOfDay } from 'date-fns';
import { RubricTypeDto } from 'src/assignments/dto/common/rubric-type.dto';
import { FeedbackGrade } from 'src/assignments/entities/feedback-grade.entity';
import { RubricTypeService } from 'src/assignments/services/rubric/rubric-type.service';
import { OrganizationDto } from 'src/organizations/dto/organization/organization.dto';
import {
  AggregatedStatisticRubricDto,
  GroupedStatisticRubricDto,
  StatisticRubricDto,
} from 'src/statistics/dto/statistic-rubric.dto';
import { TimedStudentStatisticSearchDto } from 'src/statistics/dto/timed-student-statistic-search.dto';
import { StatisticRubric } from 'src/statistics/entities/statistic-rubric.entity';
import { Statistic } from 'src/statistics/entities/statistic.entity';
import { Repository } from 'typeorm';

@Injectable()
export class StatisticRubricService {
  constructor(
    @InjectRepository(StatisticRubric)
    private readonly statisticRubricRepository: Repository<StatisticRubric>,
    @InjectRepository(FeedbackGrade)
    private readonly feedbackGradeRepository: Repository<FeedbackGrade>,
    private readonly rubricTypeService: RubricTypeService,
  ) {}

  async getAggregatedRubrics(
    organization: OrganizationDto,
    studentIds: number[],
    classTopicIds: number[],
    query?: TimedStudentStatisticSearchDto,
  ): Promise<GroupedStatisticRubricDto[]> {
    const queryBuilder = this.statisticRubricRepository
      .createQueryBuilder('statisticRubric')
      .innerJoinAndSelect('statisticRubric.statistic', 'statistic')
      .innerJoinAndSelect('statisticRubric.rubricType', 'rubricType')
      .innerJoinAndSelect('rubricType.rubricName', 'rubricName')
      .select([
        'rubricName.rubricName as "rubricName"',
        'rubricType.rubricType as "rubricTypeName"',
        'rubricType.totalGrade as "totalGrade"',
        'AVG(statisticRubric.lastGrade) as "avgLastGrade"',
        'MAX(statisticRubric.lastGrade) as "lastGrade"',
      ])
      .where('statistic.studentId  IN (:...studentIds)', {
        studentIds: studentIds.length ? studentIds : [null],
      })
      .andWhere('statistic.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('statistic.classTopicId IN (:...classTopicIds)', {
        classTopicIds: classTopicIds.length ? classTopicIds : [null],
      })
      .andWhere('statistic.createdAt BETWEEN :dateFromStart AND :dateFromEnd', {
        dateFromStart: startOfDay(query.dateFrom),
        dateFromEnd: endOfDay(query.dateFrom),
      })
      .andWhere('statistic.updatedAt BETWEEN :dateToStart AND :dateToEnd', {
        dateToStart: startOfDay(query.dateTo),
        dateToEnd: endOfDay(query.dateTo),
      })
      .groupBy('rubricName.rubricName')
      .addGroupBy('rubricType.rubricType')
      .addGroupBy('rubricType.totalGrade');

    let aggregatedRubrics;

    if (await queryBuilder.getCount()) {
      // Get the aggregated rubrics for the user from the cache
      aggregatedRubrics = await queryBuilder.getRawMany();
    } else {
      // If there are no aggregated rubrics, return generate new rubrics on the fly
      aggregatedRubrics = await this.generateAggregatedRubrics(
        organization,
        studentIds,
        classTopicIds,
        query.dateFrom,
        query.dateTo,
      );

      aggregatedRubrics = aggregatedRubrics.map((rubric) => {
        return {
          rubricTypeName: rubric.rubricType.rubricType,
          avgLastGrade: rubric.averageFloat,
          lastGrade: rubric.lastGrade,
          rubricName: rubric.rubricType?.rubricName?.rubricName,
          totalGrade: rubric.rubricType?.totalGrade,
        } as unknown as StatisticRubricDto;
      });
    }

    // Group rubrics by rubricName
    const groupedRubricsMap = aggregatedRubrics.reduce(
      (acc, rubric) => {
        if (!acc[rubric.rubricName]) {
          acc[rubric.rubricName] = [];
        }
        acc[rubric.rubricName].push(rubric);
        return acc;
      },
      {} as Record<string, typeof aggregatedRubrics>,
    );

    const groupedRubrics = Object.entries(groupedRubricsMap).map(
      ([rubricName, rubrics]) => ({
        rubricName,
        rubrics,
      }),
    );

    return plainToInstance(GroupedStatisticRubricDto, groupedRubrics, {
      excludeExtraneousValues: true,
    });
  }

  async updateAggregatedStatisticsCache(
    organization: OrganizationDto,
    statistic: Statistic,
  ) {
    this.statisticRubricRepository.save(
      await this.generateAggregatedRubrics(
        organization,
        [statistic.student.id],
        [statistic.classTopic.id],
        statistic.createdAt,
        statistic.updatedAt,
        statistic,
      ),
    );
  }

  async generateAggregatedRubrics(
    organization: OrganizationDto,
    userIds: number[],
    classTopicIds: number[],
    createdFrom: Date = startOfDay(new Date()),
    createdTo: Date = endOfDay(new Date()),
    statistic?: Statistic,
  ) {
    const rubricTypes = await this.rubricTypeService.findAllForFilters();
    const rubrics = [];

    for (const rubricType of rubricTypes) {
      const average = await this.calculateRubricValue(
        organization,
        userIds,
        classTopicIds,
        rubricType,
        'average',
        createdFrom,
        createdTo,
      );

      const last = await this.calculateRubricValue(
        organization,
        userIds,
        classTopicIds,
        rubricType,
        'last',
        createdFrom,
        createdTo,
      );

      rubrics.push({
        organization: { id: organization.id },
        statistic: { id: statistic?.id },
        rubricType: {
          id: rubricType.id,
          rubricType: rubricType.rubricType,
          totalGrade: rubricType.totalGrade,
          rubricName: {
            id: rubricType.rubricName.id,
            rubricName: rubricType.rubricName.rubricName,
          },
        },
        averageFloat: Math.round((average / rubricType.maxGrade) * 100),
        lastGrade: Math.round((last / rubricType.maxGrade) * 100),
      });
    }

    return this.statisticRubricRepository.create(rubrics);
  }

  private async calculateRubricValue(
    organization: OrganizationDto,
    userIds: number[],
    classTopicIds: number[],
    rubricType: RubricTypeDto,
    type: 'average' | 'last',
    createdFrom: Date = startOfDay(new Date()),
    createdTo: Date = endOfDay(new Date()),
  ) {
    const queryBuilder = this.feedbackGradeRepository
      .createQueryBuilder('feedbackGrade')
      .innerJoinAndSelect('feedbackGrade.submission', 'submission')
      .innerJoinAndSelect('submission.assignment', 'assignment')
      .select([
        type === 'average'
          ? 'AVG(feedbackGrade.grade) as "grade"'
          : 'feedbackGrade.grade as "grade"',
      ])
      .where('submission.studentId IN (:...studentIds)', {
        studentIds: userIds.length ? userIds : [null],
      })
      .andWhere('feedbackGrade.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('assignment.classTopicId IN (:...classTopicIds)', {
        classTopicIds: classTopicIds.length ? classTopicIds : [null],
      })
      .andWhere('feedbackGrade.rubricTypeId = :rubricType', {
        rubricType: rubricType.id,
      })
      .andWhere('submission.submissionAt BETWEEN :dateFrom AND :dateTo', {
        dateFrom: startOfDay(createdFrom),
        dateTo: endOfDay(createdTo),
      });

    if (type === 'last') {
      queryBuilder.orderBy('feedbackGrade.createdAt', 'DESC').limit(1);
    }

    const result = await queryBuilder.getRawOne();

    return result?.grade || 0;
  }
}
