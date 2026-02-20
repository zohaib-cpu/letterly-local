import { Injectable } from '@nestjs/common';
import { UserService } from '../user/services/user/user.service';
import { StatusDto } from '../common/dto/status.dto';

@Injectable()
export class HooksService {
  constructor(private readonly userService: UserService) {}

  async providerLink(
    provider: string,
    userId: string,
    googleUserId: string,
  ): Promise<StatusDto> {
    return await this.userService.forceLinkAccount(
      provider,
      userId,
      googleUserId,
    );
  }
}
