import { BadRequestException, Injectable } from '@nestjs/common';
import { SspCreateUserDto } from './dto/create-user.dto';
import { OnboardingService } from '../../user/services/onboarding/onboarding.service';
import { OrganizationService } from '../../organizations/services/organization.service';
import { plainToInstance } from 'class-transformer';
import { SspUserDto } from './dto/user.dto';

@Injectable()
export class SppUsersService {
  constructor(
    private readonly onboardingService: OnboardingService,
    private readonly organizationService: OrganizationService,
  ) {}

  async createUser(payload: SspCreateUserDto): Promise<SspUserDto> {
    try {
      await this.onboardingService.ifUserExists(
        payload.firstName,
        payload.lastName,
        payload.userEmail,
      );

      const organization = await this.organizationService.findOne(
        Number(payload.organizationId),
      );

      if (!organization) {
        throw new BadRequestException('Organization not found');
      }

      const user = await this.onboardingService.createGenericUser(
        organization,
        payload,
      );

      return plainToInstance(SspUserDto, user, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      throw error;
    }
  }
}
