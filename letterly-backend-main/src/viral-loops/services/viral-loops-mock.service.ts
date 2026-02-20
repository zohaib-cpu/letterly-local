import {
  BadRequestException,
  Injectable,
  Logger,
  RawBodyRequest,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ViralLoops } from '../entities/viral-loops.entity';
import { ViralLoopsBaseService } from './viral-loops-base.service';

@Injectable()
export class ViralLoopsMockService extends ViralLoopsBaseService {
  private readonly logger = new Logger(ViralLoopsMockService.name);

  constructor(
    @InjectRepository(ViralLoops)
    private viralLoopsRepository: Repository<ViralLoops>,
  ) {
    super();
  }

  async onModuleInit() {
    this.logger.warn(
      'ViralLoops Mock Service initialized - API calls will be mocked',
    );
  }

  async getCampaignParticipant(
    email: string,
    firstName?: string,
    lastName?: string,
    failOnNotFound: boolean = false,
    userActive: boolean = true,
  ) {
    if (!email) {
      throw new BadRequestException('Email is required');
    }

    if (!userActive && failOnNotFound) {
      this.logger.log(
        `Mock: Campaign participant creation for inactive user: ${email}`,
      );
    }

    this.logger.log(`Mock: getCampaignParticipant called for ${email}`);

    return {
      referralCode: `mock-${email.split('@')[0]}-${Date.now()}`,
      email: email,
      firstName: firstName,
      lastName: lastName,
    };
  }

  async getParticipantReferrer(email: string) {
    if (!email) {
      throw new BadRequestException('Email is required');
    }

    this.logger.log(`Mock: getParticipantReferrer called for ${email}`);

    return {
      referrerEmail: null,
      referralCode: null,
    };
  }

  async createCampaignParticipant(
    email: string,
    firstName?: string,
    lastName?: string,
    userActive: boolean = true,
  ) {
    if (!email) {
      throw new BadRequestException('Email is required');
    }

    if (!userActive) {
      this.logger.log(
        `Mock: Campaign participant creation for inactive user: ${email}`,
      );
    }

    this.logger.log(`Mock: createCampaignParticipant called for ${email}`);

    return {
      referralCode: `mock-${email.split('@')[0]}-${Date.now()}`,
      email: email,
      firstName: firstName,
      lastName: lastName,
    };
  }

  async isViralLoopsPurchaser(email: string) {
    this.logger.log(`Mock: isViralLoopsPurchaser called for ${email}`);
    return false; // Always return false in mock mode
  }

  async addSuccessfulReferral(email: string) {
    this.logger.log(`Mock: addSuccessfulReferral called for ${email}`);
    // No-op in mock mode
  }

  async handleWebhook(req: RawBodyRequest<Request>) {
    if (!req.body) {
      throw new BadRequestException('Request body is required');
    }

    this.logger.log('Mock: handleWebhook called');
    // No-op in mock mode - don't save webhook data
  }
}
