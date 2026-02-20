import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PasswordPolicyDto } from './password-policy.dto';
import { PasswordPolicyService } from './password-policy.service';

@ApiTags('Password policies', 'Common')
@Controller('static/password-policies')
export class PasswordPolicyController {
  constructor(private readonly passwordPolicyService: PasswordPolicyService) {}

  @Get()
  @ApiOperation({ summary: 'Get all password policies' })
  @ApiResponse({
    status: 200,
    description: 'Password policies fetched successfully',
    type: PasswordPolicyDto,
  })
  async findAll(): Promise<PasswordPolicyDto[]> {
    return this.passwordPolicyService.findAll();
  }
}
