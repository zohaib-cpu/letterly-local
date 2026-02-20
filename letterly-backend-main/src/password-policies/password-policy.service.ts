import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import { PasswordPolicy } from './password-policy.entity';
import { PasswordPolicyDto } from './password-policy.dto';
import { USER_TYPE } from '../user/constants/user-type.constant';
import { CacheManagerService } from '../cache/cache.service';

@Injectable()
export class PasswordPolicyService {
  private readonly cacheDuration = 60; // 1 minute cache duration
  private readonly cacheKey = 'password-policies:all';

  constructor(
    @InjectRepository(PasswordPolicy)
    private passwordPolicyRepository: Repository<PasswordPolicy>,
    private readonly cacheManager: CacheManagerService,
  ) {}

  async findAll(): Promise<PasswordPolicyDto[]> {
    const cachedData = await this.cacheManager.get<PasswordPolicyDto[]>(
      this.cacheKey,
      true,
    );

    if (cachedData) {
      return cachedData;
    }

    const policies = await this.passwordPolicyRepository.find({
      relations: ['userType'],
    });

    if (!policies || policies.length === 0) {
      throw new InternalServerErrorException(
        'No password policies found. Please contact support.',
      );
    }

    const result = plainToInstance(PasswordPolicyDto, policies, {
      excludeExtraneousValues: true,
    });

    await this.cacheManager.set(
      this.cacheKey,
      result,
      this.cacheDuration,
      true,
    );

    return result;
  }

  async validatePassword(
    password: string,
    userTypeId: number,
  ): Promise<boolean> {
    const policies = await this.findAll();
    const policy = policies.find(
      (p) => Number(p.userTypeId) === Number(userTypeId),
    );

    if (!policy) {
      throw new BadRequestException(
        `Password policy for user type ${USER_TYPE[Number(userTypeId)]} (ID:${userTypeId}) not found`,
      );
    }

    return (
      this.checkMinLength(password, policy.minLength) &&
      this.checkMaxLength(password, policy.maxLength) &&
      this.checkSymbol(password, policy.minSpecialCharacters) &&
      this.checkNumber(password, policy.minNumbers) &&
      this.checkUpperCase(password, policy.minUpperCase) &&
      this.checkLowerCase(password, policy.minLowerCase)
    );
  }

  private checkMinLength(password: string, minLength: number): boolean {
    if (!minLength) {
      return true;
    }

    return password.length >= minLength;
  }

  private checkMaxLength(password: string, maxLength: number): boolean {
    if (!maxLength) {
      return true;
    }

    return password.length <= maxLength;
  }

  private checkSymbol(password: string, minSymbols: number = 1): boolean {
    if (!minSymbols) {
      return true;
    }

    const matches = password.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g);
    return matches ? matches.length >= minSymbols : false;
  }

  private checkNumber(password: string, minNumbers: number = 1): boolean {
    if (!minNumbers) {
      return true;
    }

    const matches = password.match(/\d/g);
    return matches ? matches.length >= minNumbers : false;
  }

  private checkUpperCase(password: string, minUpperCase: number = 1): boolean {
    if (!minUpperCase) {
      return true;
    }

    const matches = password.match(/[A-Z]/g);
    return matches ? matches.length >= minUpperCase : false;
  }

  private checkLowerCase(password: string, minLowerCase: number = 1): boolean {
    if (!minLowerCase) {
      return true;
    }

    const matches = password.match(/[a-z]/g);
    return matches ? matches.length >= minLowerCase : false;
  }
}
