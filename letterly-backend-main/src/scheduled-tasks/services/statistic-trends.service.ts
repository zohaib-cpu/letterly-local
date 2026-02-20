import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Organization } from 'src/organizations/entities/organization.entity';
import { StatisticTrendItemService } from 'src/statistics/services/statistic-trend-item/statistic-trend-item.service';
import { StatisticTrendService } from 'src/statistics/services/statistic-trend/statistic-trend.service';
import { User } from 'src/user/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class StatisticTrendsService {
  private readonly logger = new Logger(StatisticTrendsService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Organization)
    private readonly organizationRepository: Repository<Organization>,
    private readonly statisticTrendItemService: StatisticTrendItemService,
    private readonly statisticTrendService: StatisticTrendService,
  ) {}

  @Cron('*/10 * * * * *')
  async handleCron() {}
}
