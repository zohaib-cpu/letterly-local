import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { endOfDay, startOfDay } from 'date-fns';
import { ClassTopic } from 'src/classes/entities/class-topic.entity';
import { OrganizationDto } from 'src/organizations/dto/organization/organization.dto';
import { Organization } from 'src/organizations/entities/organization.entity';
import { STATISTIC_TREND_DATA_TYPE } from 'src/statistics/constants/statistic-trend-data-type.constant';
import { STATISTIC_TREND_ITEM_CODE } from 'src/statistics/constants/statistic-trend-item.constant';
import { StatisticTrendItem } from 'src/statistics/entities/statistic-trend-item.entity';
import { StatisticTrend } from 'src/statistics/entities/statistic-trend.entity';
import { StatisticTrendItemService } from 'src/statistics/services/statistic-trend-item/statistic-trend-item.service';
import { User } from 'src/user/entities/user.entity';
import { MoreThanOrEqual, Repository } from 'typeorm';

@Injectable()
export class StatisticTrendService {
  constructor(
    @InjectRepository(StatisticTrend)
    private readonly statisticTrendRepository: Repository<StatisticTrend>,
    private readonly statisticTrendItemService: StatisticTrendItemService,
  ) {}

  async getTrendValue(
    organization: OrganizationDto,
    userIds: number[],
    classTopicIds: number[],
    statisticTrendItemId: STATISTIC_TREND_ITEM_CODE,
    iterator: (trend: StatisticTrend[]) => number,
    createdFrom: Date = new Date(),
    createdTo: Date = new Date(),
  ): Promise<number> {
    const queryBuilder = this.statisticTrendRepository
      .createQueryBuilder('statisticTrend')
      .select([
        'statisticTrend.intValue as "intValue"',
        'statisticTrend.floatValue as "floatValue"',
        'statisticTrend.percentage as "percentage"',
      ])
      .where('statisticTrend.userId IN (:...studentIds)', {
        studentIds: userIds.length ? userIds : [null],
      })
      .andWhere('statisticTrend.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('statisticTrend.classTopicId IN (:...classTopicIds)', {
        classTopicIds: classTopicIds.length ? classTopicIds : [null],
      })
      .andWhere('statisticTrend.statisticTrendItemId = :statisticTrendItemId', {
        statisticTrendItemId: statisticTrendItemId,
      })
      .andWhere('statisticTrend.trendDate BETWEEN :dateFrom AND :dateTo', {
        dateFrom: startOfDay(createdFrom),
        dateTo: endOfDay(createdTo),
      });

    const result = iterator(await queryBuilder.getRawMany());

    return isNaN(result) ? 0 : result;
  }

  async createOrUpdateTrend(
    user: User,
    organization: Organization,
    classTopic: ClassTopic,
    statisticTrendItemId: STATISTIC_TREND_ITEM_CODE,
    value: number,
    valueUpdateType: 'ADD' | 'SET' = 'ADD',
  ) {
    const statisticTrend = await this.statisticTrendRepository.findOne({
      where: {
        user: { id: user.id },
        organization: { id: organization.id },
        classTopic: { id: classTopic.id },
        statisticTrendItem: { id: statisticTrendItemId },
        trendDate: MoreThanOrEqual(startOfDay(new Date())),
      },
    });

    const statisticTrendItem = await this.statisticTrendItemService.findOne(
      organization,
      statisticTrendItemId,
    );

    if (!statisticTrendItem) {
      // Skip if statistic trend item doesn't exist for this organization
      return null;
    }

    if (!statisticTrend) {
      return await this.statisticTrendRepository.save({
        user: { id: user.id },
        organization: { id: organization.id },
        classTopic: { id: classTopic.id },
        statisticTrendItem: { id: statisticTrendItem.id },
        trendDate: startOfDay(new Date()),
        ...this.createTrendValueColumns(statisticTrendItem, value),
      });
    }

    return await this.statisticTrendRepository.save({
      ...statisticTrend,
      updatedAt: new Date(),
      ...this.updateTrendValueColumns(
        statisticTrendItem,
        statisticTrend,
        value,
        valueUpdateType,
      ),
    });
  }

  private createTrendValueColumns(
    statisticTrendItem: StatisticTrendItem,
    value: number,
  ) {
    return {
      intValue:
        statisticTrendItem.dateType === STATISTIC_TREND_DATA_TYPE.INTEGER
          ? Math.round(value)
          : 0,
      floatValue:
        statisticTrendItem.dateType === STATISTIC_TREND_DATA_TYPE.FLOAT
          ? parseFloat(value.toFixed(2))
          : 0,
      percentage:
        statisticTrendItem.dateType === STATISTIC_TREND_DATA_TYPE.PERCENTAGE
          ? Math.round(value)
          : 0,
    };
  }

  private updateTrendValueColumns(
    statisticTrendItem: StatisticTrendItem,
    statisticTrend: StatisticTrend,
    value: number,
    valueUpdateType: 'ADD' | 'SET' = 'ADD',
  ) {
    return {
      intValue:
        statisticTrendItem.dateType === STATISTIC_TREND_DATA_TYPE.INTEGER
          ? valueUpdateType === 'ADD'
            ? Math.round(statisticTrend.intValue + value)
            : Math.round(value)
          : 0,
      floatValue:
        statisticTrendItem.dateType === STATISTIC_TREND_DATA_TYPE.FLOAT
          ? valueUpdateType === 'ADD'
            ? parseFloat((statisticTrend.floatValue + value).toFixed(2))
            : parseFloat(value.toFixed(2))
          : 0,
      percentage:
        statisticTrendItem.dateType === STATISTIC_TREND_DATA_TYPE.PERCENTAGE
          ? valueUpdateType === 'ADD'
            ? Math.round(statisticTrend.percentage + value)
            : Math.round(value)
          : 0,
    };
  }
}
