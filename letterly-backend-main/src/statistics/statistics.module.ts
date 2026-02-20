import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AssignmentsModule } from 'src/assignments/assignment.module';
import { AssignmentStatus } from 'src/assignments/entities/assignment-status.entity';
import { FeedbackGrade } from 'src/assignments/entities/feedback-grade.entity';
import { FeedbackKnowledgePoint } from 'src/assignments/entities/feedback-knowledge-point.entity';
import { Submission } from 'src/assignments/entities/submission.entity';
import { ClassTopic } from 'src/classes/entities/class-topic.entity';
import { ClassTopicService } from 'src/classes/services/class-topic.service';
import { ColorBand } from 'src/common/entities/color-band.entity';
import { AssignmentStatusListener } from 'src/statistics/listeners/assignment-status.listener';
import { MatrixService } from 'src/statistics/services/matrix/matrix.service';
import { StatisticRubricService } from 'src/statistics/services/statistic-rubric/statistic-rubric.service';
import { StatisticTrendItemService } from 'src/statistics/services/statistic-trend-item/statistic-trend-item.service';
import { StatisticTrendService } from 'src/statistics/services/statistic-trend/statistic-trend.service';
import { KnowledgePoint } from '../assignments/entities/knowledge-point.entity';
import { ClassesModule } from '../classes/classes.module';
import { LanguagesModule } from '../languages/languages.module';
import { OrganizationsModule } from '../organizations/organization.module';
import { UserModule } from '../user/user.module';
import { Matrix } from './entities/matrix.entity';
import { StatisticRubric } from './entities/statistic-rubric.entity';
import { StatisticTrendItem } from './entities/statistic-trend-item.entity';
import { StatisticTrend } from './entities/statistic-trend.entity';
import { Statistic } from './entities/statistic.entity';
import { StatisticsController } from './statistics.controller';
import { StatisticsService } from './statistics.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Matrix,
      Statistic,
      StatisticRubric,
      StatisticTrend,
      StatisticTrendItem,
      ClassTopicService,
      KnowledgePoint,
      ColorBand,
      AssignmentStatus,
      ClassTopic,
      FeedbackGrade,
      FeedbackKnowledgePoint,
      Submission,
    ]),
    ConfigModule,
    LanguagesModule,
    UserModule,
    ClassesModule,
    OrganizationsModule,
    AssignmentsModule,
  ],
  providers: [
    StatisticsService,
    StatisticTrendItemService,
    StatisticTrendService,
    StatisticRubricService,
    MatrixService,
    AssignmentStatusListener,
  ],
  controllers: [StatisticsController],
  exports: [
    StatisticsService,
    StatisticTrendItemService,
    StatisticTrendService,
    StatisticRubricService,
    MatrixService,
  ],
})
export class StatisticsModule {}
