import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Document } from '../../documents/entities/document.entity';
import { DocumentPublishService } from '../../documents/services/document-publish/document-publish.service';
import { In } from 'typeorm';
import { Configuration } from '../../organizations/entities/configuration.entity';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MigrationJournalService {
  private readonly logger = new Logger(MigrationJournalService.name);
  private readonly MIGRATION_CODE = 'migration_journal_service_01_2025';
  private readonly BATCH_SIZE = 50;

  constructor(
    @InjectRepository(Document)
    private documentRepository: Repository<Document>,
    private readonly documentPublishService: DocumentPublishService,
    @InjectRepository(Configuration)
    private configurationRepository: Repository<Configuration>,
    private readonly configService: ConfigService,
  ) {}

  @Cron('* * * * *')
  async processMigration() {
    if (
      !this.configService.get('WORDPRESS_API_ENABLED') ||
      this.configService.get('WORDPRESS_API_ENABLED') === 'false'
    ) {
      return;
    }

    if (!this.configService.get('WORDPRESS_API_KEY')) {
      this.logger.error('WORDPRESS_API_KEY is not set');
      return;
    }

    this.logger.log('Starting document migration to WordPress');

    try {
      // Get or create migration configuration
      let migrationConfig = await this.configurationRepository.findOne({
        where: { code: this.MIGRATION_CODE },
      });

      if (!migrationConfig) {
        migrationConfig = this.configurationRepository.create({
          code: this.MIGRATION_CODE,
          configuration: {
            documentIds:
              '26633,26634,26635,26636,26637,26638,26639,26640,26641,26642,26643,26644,26645,26646,26647,26648,26649,26650,26651,26652,26653,26654,26655,26656,26657,26658,26659,26660,26661,26662,26663,26664,26665,26666,26667,26668,26669,26670,26671,26672,26673,26674,26675,26676,26677,26678,26679,26680,26681,26682,26683,26684,26685,26686,26687,26688,26689,26690,26691,26692,26693,26694,26695,26696,26697,26698,26699,26700,26701,26702,26703,26704,26705,26706,26707,26708,26709,26710,26711,26712,26713,26714,26715,26716,26717,26718,26719,26720,26721,26722,26723,26724,26725,26726,26727,26728,26729,26730,26731,26732,26733,26734,26735,26736,26737,26738,26739,26740,26741,26742,26743,26744,26745,26746,26747,26748,26749,26750,26751,26752,26753,26754,26755,26756,26757,26758,26759,26760,26761,26762,26763,26764,26765', // Your list of IDs as string
            currentSkip: '0',
            batchSize: this.BATCH_SIZE.toString(),
          },
        });
        await this.configurationRepository.save(migrationConfig);
      }

      const allDocumentIds = migrationConfig.configuration.documentIds
        .split(',')
        .map(Number);
      const currentSkip = Number(migrationConfig.configuration.currentSkip);
      const batchSize = Number(migrationConfig.configuration.batchSize);

      // Get next batch of IDs using the configured batch size
      const batchIds = allDocumentIds.slice(
        currentSkip,
        currentSkip + batchSize,
      );

      if (batchIds.length === 0) {
        this.logger.log('No more documents to process');
        return;
      }

      // Get unpublished documents from the current batch
      const documents = await this.documentRepository.find({
        where: {
          id: In(batchIds),
          published: false,
        },
        order: { id: 'ASC' },
      });

      this.logger.log(
        `Found ${documents.length} unpublished documents to process`,
      );

      for (const document of documents) {
        try {
          await this.documentPublishService.publishDocumentOld(
            document.organization,
            document.id,
          );
          this.logger.log(`Successfully published document ${document.id}`);
        } catch (error) {
          this.logger.error(
            `Failed to publish document ${document.id}: ${error.message}`,
          );
        }
      }

      // Update skip count using the configured batch size
      migrationConfig.configuration.currentSkip = (
        currentSkip + batchSize
      ).toString();
      await this.configurationRepository.save(migrationConfig);
    } catch (error) {
      this.logger.error(`Migration process failed: ${error.message}`);
    }
  }
}
