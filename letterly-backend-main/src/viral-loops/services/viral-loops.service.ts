import { HttpService } from '@nestjs/axios';
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
  RawBodyRequest,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import axios from 'axios';
import { firstValueFrom } from 'rxjs';
import { Repository } from 'typeorm';
import { ViralLoops } from '../entities/viral-loops.entity';
import { ViralLoopsBaseService } from './viral-loops-base.service';

@Injectable()
export class ViralLoopsService extends ViralLoopsBaseService {
  private readonly logger = new Logger(ViralLoopsService.name);
  private viralLoops: HttpService;

  constructor(
    @InjectRepository(ViralLoops)
    private viralLoopsRepository: Repository<ViralLoops>,
  ) {
    super();
  }

  async onModuleInit() {
    if (!process.env.VIRAL_LOOPS_API_TOKEN) {
      throw new InternalServerErrorException(
        'Viral Loops API token is not set',
      );
    }

    if (!process.env.VIRAL_LOOPS_CAMPAIGN_ID) {
      throw new InternalServerErrorException(
        'Viral Loops campaign ID is not set',
      );
    }

    this.viralLoops = new HttpService(
      axios.create({
        baseURL: 'https://app.viral-loops.com/api/v3/',
        headers: {
          'Content-Type': 'application/json',
          apiToken: process.env.VIRAL_LOOPS_API_TOKEN,
        },
      }),
    );

    this.logger.log('ViralLoopsService initialized');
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

    // // Don't create campaigns for inactive users
    // if (!userActive) {
    //   this.logger.log(
    //     `Skipping campaign participant creation for inactive user: ${email}`,
    //   );
    //   return null;
    // }

    try {
      const response = await firstValueFrom(
        this.viralLoops.get(
          'campaign/participant/data?email=' + encodeURIComponent(email),
        ),
      );

      return response.data;
    } catch (err) {
      if (err.response?.status === 404 && !failOnNotFound) {
        return await this.createCampaignParticipant(
          email,
          firstName,
          lastName,
          userActive,
        );
      }

      const errorMessage =
        err?.response?.data?.message || err?.message || 'unknown error';
      this.logger.error(
        `Error getting campaign participant for email: ${email}, status: ${err.response?.status}, message: ${errorMessage}`,
      );

      throw new InternalServerErrorException(
        `Error getting campaign participant: ${errorMessage}`,
      );
    }
  }

  async getParticipantReferrer(email: string) {
    if (!email) {
      throw new BadRequestException('Email is required');
    }

    try {
      const response = await firstValueFrom(
        this.viralLoops.get('campaign/participant/referrer?email=' + email),
      );

      return response.data;
    } catch (err) {
      throw new InternalServerErrorException(
        'Error getting campaign participant referrer: ' +
          err?.response?.data?.message || 'unknown error',
      );
    }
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

    // // Don't create campaigns for inactive users
    // if (!userActive) {
    //   this.logger.log(
    //     `Skipping campaign participant creation for inactive user: ${email}`,
    //   );
    //   return null;
    // }

    try {
      const user = await firstValueFrom(
        this.viralLoops.post('campaign/participant', {
          user: {
            email,
            ...(firstName && { firstname: firstName }),
            ...(lastName && { lastname: lastName }),
          },
        }),
      );

      return user.data;
    } catch (err) {
      throw new InternalServerErrorException(
        'Error creating campaign participant: ' +
          'first name: ' +
          firstName +
          ' ' +
          'last name: ' +
          lastName +
          ' ' +
          'email: ' +
          email +
          ' ' +
          'user active: ' +
          userActive +
          ' ' +
          'error: ' +
          err?.response?.data?.message || 'unknown error',
      );
    }
  }

  async isViralLoopsPurchaser(email: string) {
    const viralLoops = await this.viralLoopsRepository.exists({
      where: {
        purchaser: email,
      },
    });

    return viralLoops;
  }

  async addSuccessfulReferral(email: string) {
    try {
      await firstValueFrom(
        this.viralLoops.post('campaign/participant/convert', {
          fromDashboard: false,
          user: { email },
        }),
      );
    } catch (err) {
      this.logger.error(
        'Error adding successful referral: ' + err?.response?.data?.message ||
          'unknown error',
      );
    }
  }

  async handleWebhook(req: RawBodyRequest<Request>) {
    if (!req.body) {
      throw new BadRequestException('Request body is required');
    }

    const body = req.body as any;

    if (body?.type === 'participation') {
      try {
        await this.viralLoopsRepository.save({
          referrer: body.referrer.email || '- unknown -',
          referralCode: body.referrer.referralCode || '- unknown -',
          purchaser: body.user.email || '- unknown -',
        });
      } catch (err) {
        this.logger.error(
          'Error saving viral loops data: ' + err?.response?.data?.message ||
            'unknown error',
        );
      }
    }
  }
}
