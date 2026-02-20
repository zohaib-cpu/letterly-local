import { RawBodyRequest } from '@nestjs/common';

export abstract class ViralLoopsBaseService {
  abstract onModuleInit(): Promise<void>;

  abstract getCampaignParticipant(
    email: string,
    firstName?: string,
    lastName?: string,
    failOnNotFound?: boolean,
    userActive?: boolean,
  ): Promise<any>;

  abstract getParticipantReferrer(email: string): Promise<any>;

  abstract createCampaignParticipant(
    email: string,
    firstName?: string,
    lastName?: string,
    userActive?: boolean,
  ): Promise<any>;

  abstract isViralLoopsPurchaser(email: string): Promise<boolean>;

  abstract addSuccessfulReferral(email: string): Promise<void>;

  abstract handleWebhook(req: RawBodyRequest<Request>): Promise<void>;
}
