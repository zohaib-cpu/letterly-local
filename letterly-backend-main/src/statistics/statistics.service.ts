import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { addDays, endOfDay, isBefore, startOfDay } from 'date-fns';
import { UserReq } from 'src/auth/types/user-req.type';
import { ClassTopicDto } from 'src/classes/dto/class-topic/class-topic.dto';
import { ClassTopicService } from 'src/classes/services/class-topic.service';
import { LanguageContext } from 'src/languages/services/language-context.service';
import { STATISTIC_TREND_ITEM_CODE } from 'src/statistics/constants/statistic-trend-item.constant';
import { StatisticTrend } from 'src/statistics/entities/statistic-trend.entity';
import { StatisticRubricService } from 'src/statistics/services/statistic-rubric/statistic-rubric.service';
import { StatisticTrendService } from 'src/statistics/services/statistic-trend/statistic-trend.service';
import { UserDto } from 'src/user/dto/user.dto';
import { UserLinkService } from 'src/user/services/user-link/user-link.service';
import { all_promise_settled } from 'src/util/promise';
import { Repository } from 'typeorm';
import { OrganizationDto } from '../organizations/dto/organization/organization.dto';
import { UserContext } from '../user/services/user/user-context.service';
import { StatisticDto } from './dto/statistics.dto';
import { TimedStudentStatisticSearchDto } from './dto/timed-student-statistic-search.dto';
import { Statistic } from './entities/statistic.entity';

@Injectable()
export class StatisticsService {
  constructor(
    @InjectRepository(Statistic)
    private readonly statisticRepository: Repository<Statistic>,
    private readonly userContext: UserContext,
    private readonly statisticTrendService: StatisticTrendService,
    private readonly statisticRubricService: StatisticRubricService,
    private readonly userLinkService: UserLinkService,
    private readonly classTopicService: ClassTopicService,
    private readonly languageContext: LanguageContext,
  ) {}

  async filterStudentClassIds(
    organization: OrganizationDto,
    classIds: number[],
  ) {
    // All ClassIds linked to User
    const linkedClassIdsToUser =
      await this.userLinkService.findAllLinkedClassIds(
        this.userContext.getID(true),
        organization.id,
        this.languageContext.getID(),
      );

    // ClassIds that both user is associated with the user and provided
    // in the query. In case query does not contain any classIds input
    // it simply passes all linked Ids
    const userClassIds =
      classIds && classIds.length > 0
        ? classIds.filter((id) => linkedClassIdsToUser.includes(id))
        : linkedClassIdsToUser;

    return await this.classTopicService.findIdsLinkedToClassIds(userClassIds);
  }

  async filterCoachClassIds(organization: OrganizationDto, classIds: number[]) {
    // All ClassIds linked to User
    const linkedClassIdsToUser =
      await this.classTopicService.findAllClassIdsForCoach(
        organization,
        this.userContext.getID(),
      );

    // ClassIds that both user is associated with the user and provided
    // in the query. In case query does not contain any classIds input
    // it simply passes all linked Ids
    const userClassIds =
      classIds && classIds.length > 0
        ? classIds.filter((id) => linkedClassIdsToUser.includes(id))
        : linkedClassIdsToUser;

    return await this.classTopicService.findIdsLinkedToClassIds(userClassIds);
  }

  async filterCoachStudentIds(
    organization: OrganizationDto,
    studentIds: number[],
  ) {
    // All StudentIds linked to Coach
    const linkedClassIdsToUser =
      await this.userLinkService.findAllLinkedStudentIds(
        organization,
        this.userContext.getID(),
      );

    // StudentIds that both user is associated with the user and provided
    // in the query. In case query does not contain any classIds input
    // it simply passes all linked Ids
    return studentIds && studentIds.length > 0
      ? studentIds.filter((id) => linkedClassIdsToUser.includes(id))
      : linkedClassIdsToUser;
  }

  async getAggregatedStatistics(
    organization: OrganizationDto,
    studentIds: number[],
    classTopicIds: number[],
    query?: TimedStudentStatisticSearchDto,
  ): Promise<StatisticDto> {
    let aggregatedStats: StatisticDto;

    if (studentIds.length === 1) {
      const queryBuilder = this.statisticRepository
        .createQueryBuilder('statistic')
        .select([
          'SUM(statistic.wordWritten) as "wordWritten"',
          'SUM(statistic.timeSpentStudying) as "timeSpentStudying"',
          'SUM(statistic.numberAssignments) as "numberAssignments"',
          'SUM(statistic.numberArticlesPublished) as "numberArticlesPublished"',
          'AVG(statistic.skillImproved) as "skillImprovedPercentage"',
          'AVG(statistic.feedbackRevisedPercentage) as "feedbackRevisedPercentage"',
          'AVG(statistic.assignmentsOnTimePercentage) as "assignmentsOnTimePercentage"',
          'AVG(statistic.averageGrade) as "averageGrade"',
        ])
        .andWhere('statistic.studentId IN (:...studentIds)', {
          studentIds: studentIds.length ? studentIds : [null],
        })
        .andWhere('statistic.organizationId = :organizationId', {
          organizationId: organization.id,
        })
        .andWhere('statistic.classTopicId IN (:...classTopicIds)', {
          classTopicIds: classTopicIds.length ? classTopicIds : [null],
        })
        .andWhere(
          'statistic.createdAt BETWEEN :dateFromStart AND :dateFromEnd',
          {
            dateFromStart: startOfDay(query.dateFrom),
            dateFromEnd: endOfDay(query.dateFrom),
          },
        )
        .andWhere('statistic.updatedAt BETWEEN :dateToStart AND :dateToEnd', {
          dateToStart: startOfDay(query.dateTo),
          dateToEnd: endOfDay(query.dateTo),
        });

      if (await queryBuilder.getCount()) {
        // Get the aggregated statistics for the user from the cache
        aggregatedStats = await queryBuilder.getRawOne();
      }
    }

    if (!aggregatedStats) {
      // If there are no aggregated statistics, return generate new statistics on the fly
      aggregatedStats = await this.generateAggregatedStatistic(
        organization,
        studentIds,
        classTopicIds,
        query.dateFrom,
        query.dateTo,
      );
    }

    // Calculate numberAssignmentsVer2 dynamically from submission table
    const studentIdsArray = studentIds.length ? studentIds : [null];
    const classTopicIdsArray = classTopicIds.length ? classTopicIds : [null];
    const dateFromStart = startOfDay(query.dateFrom);
    const dateToEnd = endOfDay(query.dateTo);

    const numberAssignmentsVer2Result =
      await this.statisticRepository.manager.query(
        `
        SELECT COUNT(DISTINCT s.id) as "numberAssignmentsVer2"
        FROM submission s
        INNER JOIN assignment a ON s."assignmentId" = a.id
        INNER JOIN submission_type st ON s."submissionTypeId" = st.id
        INNER JOIN submission_type_usage_type stut ON st."submissionTypeUsageTypeId" = stut.id
        WHERE s."studentId" = ANY($1::bigint[])
          AND s."organizationId" = $2
          AND a."classTopicId" = ANY($3::bigint[])
          AND s."submissionAt" BETWEEN $4 AND $5
          AND s."deletedAt" IS NULL
          AND stut.id = 1
        `,
        [
          studentIdsArray,
          organization.id,
          classTopicIdsArray,
          dateFromStart,
          dateToEnd,
        ],
      );

    // Ensure aggregatedStats is a plain object and add numberAssignmentsVer2
    const statsObject: any = { ...aggregatedStats };
    statsObject.numberAssignmentsVer2 = parseInt(
      numberAssignmentsVer2Result[0]?.numberAssignmentsVer2 || '0',
      10,
    );

    return plainToInstance(StatisticDto, statsObject, {
      excludeExtraneousValues: true,
    });
  }

  async updateAggregatedStatisticsCache(
    user: UserDto | UserReq,
    organization: OrganizationDto,
    classTopic: ClassTopicDto,
  ) {
    // Delete all statistics for the user, organization, and class topic
    await this.statisticRepository.delete({
      student: { id: user.id },
      organization: { id: organization.id },
      classTopic: { id: classTopic.id },
    });

    // Generate new 30-days aggregated statistics
    const aggregated30 = await this.statisticRepository.save(
      await this.generateAggregatedStatistic(
        organization,
        user,
        classTopic,
        addDays(startOfDay(new Date()), -30),
      ),
    );

    // Generate new 30-days aggregated rubrics
    await this.statisticRubricService.updateAggregatedStatisticsCache(
      organization,
      aggregated30,
    );

    // Generate new 7-days aggregated statistics
    const aggregated7 = await this.statisticRepository.save(
      await this.generateAggregatedStatistic(
        organization,
        user,
        classTopic,
        addDays(startOfDay(new Date()), -7),
      ),
    );

    // Generate new 7-days aggregated rubrics
    await this.statisticRubricService.updateAggregatedStatisticsCache(
      organization,
      aggregated7,
    );
  }

  async generateAggregatedStatistic(
    organization: OrganizationDto,
    user: UserDto | UserReq | number[],
    classTopic: ClassTopicDto | number[],
    createdFrom: Date = startOfDay(new Date()),
    createdTo: Date = endOfDay(new Date()),
  ): Promise<Statistic> {
    const aggregatedStats = {
      wordWritten: this.statisticTrendService.getTrendValue(
        organization,
        Array.isArray(user) ? user : [user.id],
        Array.isArray(classTopic) ? classTopic : [classTopic.id],
        STATISTIC_TREND_ITEM_CODE.WORD_WRITTEN,
        StatisticsService.statisticSum('intValue'),
        createdFrom,
        createdTo,
      ),
      skillImproved: this.statisticTrendService.getTrendValue(
        organization,
        Array.isArray(user) ? user : [user.id],
        Array.isArray(classTopic) ? classTopic : [classTopic.id],
        STATISTIC_TREND_ITEM_CODE.SKILL_IMPROVEMENT,
        StatisticsService.statisticSum('intValue'),
        createdFrom,
        createdTo,
      ),
      timeSpentStudying: this.statisticTrendService.getTrendValue(
        organization,
        Array.isArray(user) ? user : [user.id],
        Array.isArray(classTopic) ? classTopic : [classTopic.id],
        STATISTIC_TREND_ITEM_CODE.TIME_SPENT,
        StatisticsService.statisticSum('intValue'),
        createdFrom,
        createdTo,
      ),
      numberAssignments: this.statisticTrendService.getTrendValue(
        organization,
        Array.isArray(user) ? user : [user.id],
        Array.isArray(classTopic) ? classTopic : [classTopic.id],
        STATISTIC_TREND_ITEM_CODE.NUMBER_ASSIGNMENTS,
        StatisticsService.statisticSum('intValue'),
        createdFrom,
        createdTo,
      ),
      numberArticlesPublished: this.statisticTrendService.getTrendValue(
        organization,
        Array.isArray(user) ? user : [user.id],
        Array.isArray(classTopic) ? classTopic : [classTopic.id],
        STATISTIC_TREND_ITEM_CODE.ARTICLES_PUBLISHED,
        StatisticsService.statisticSum('intValue'),
        createdFrom,
        createdTo,
      ),
      feedbackRevisedPercentage: this.statisticTrendService.getTrendValue(
        organization,
        Array.isArray(user) ? user : [user.id],
        Array.isArray(classTopic) ? classTopic : [classTopic.id],
        STATISTIC_TREND_ITEM_CODE.FEEDBACK_REVISED,
        StatisticsService.statisticAverage('percentage'),
        createdFrom,
        createdTo,
      ),
      averageGrade: this.statisticTrendService.getTrendValue(
        organization,
        Array.isArray(user) ? user : [user.id],
        Array.isArray(classTopic) ? classTopic : [classTopic.id],
        STATISTIC_TREND_ITEM_CODE.AVERAGE_GRADE,
        StatisticsService.statisticAverage('percentage'),
        createdFrom,
        createdTo,
      ),
      assignmentsOnTimePercentage: this.statisticTrendService.getTrendValue(
        organization,
        Array.isArray(user) ? user : [user.id],
        Array.isArray(classTopic) ? classTopic : [classTopic.id],
        STATISTIC_TREND_ITEM_CODE.ASSIGNMENTS_COMPLETED_ON_TIME,
        StatisticsService.statisticAverage('percentage'),
        createdFrom,
        createdTo,
      ),
    };

    return this.statisticRepository.create({
      student: {
        id: Array.isArray(user)
          ? user.length === 1
            ? classTopic[0]
            : null
          : user.id,
      },
      organization: { id: organization.id },
      classTopic: {
        id: Array.isArray(classTopic)
          ? classTopic.length === 1
            ? classTopic[0]
            : null
          : classTopic.id,
      },
      createdAt: createdFrom,
      updatedAt: isBefore(createdTo, new Date()) ? createdTo : new Date(),
      ...(await all_promise_settled(aggregatedStats)),
    });
  }

  private static statisticSum(
    field: 'percentage' | 'intValue' | 'floatValue',
  ): (trends: StatisticTrend[]) => number {
    return (trends: StatisticTrend[]) => {
      const value = trends.reduce((acc, trend) => acc + trend[field], 0);

      return field === 'floatValue'
        ? parseFloat(value.toFixed(2))
        : Math.round(value);
    };
  }

  private static statisticAverage(
    field: 'percentage' | 'intValue' | 'floatValue',
  ): (trends: StatisticTrend[]) => number {
    return (trends: StatisticTrend[]) => {
      const sum = trends.reduce((acc, trend) => acc + trend[field], 0);
      const value = sum / trends.length;

      return field === 'floatValue'
        ? parseFloat(value.toFixed(2))
        : Math.round(value);
    };
  }
}
