import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Organization } from 'src/organizations/entities/organization.entity';
import { STATISTIC_TREND_ITEM_CODE } from 'src/statistics/constants/statistic-trend-item.constant';
import { StatisticTrendItem } from 'src/statistics/entities/statistic-trend-item.entity';
import { Repository } from 'typeorm';

@Injectable()
export class StatisticTrendItemService {
  constructor(
    @InjectRepository(StatisticTrendItem)
    private readonly statisticTrendItemRepository: Repository<StatisticTrendItem>,
  ) {}

  async findAll(organization: Organization): Promise<StatisticTrendItem[]> {
    return await this.statisticTrendItemRepository.find({
      where: { organization: { id: organization.id } },
    });
  }

  async findOne(
    organization: Organization,
    id: STATISTIC_TREND_ITEM_CODE,
  ): Promise<StatisticTrendItem> {
    return await this.statisticTrendItemRepository.findOne({
      where: { organization: { id: organization.id }, id },
    });
  }
}
