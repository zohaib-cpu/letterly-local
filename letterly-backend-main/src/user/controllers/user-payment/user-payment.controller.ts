import {
  ClassSerializerInterceptor,
  Controller,
  Post,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtGuard } from 'src/auth/guards/jwt.guard';
import { UserReq } from 'src/auth/types/user-req.type';
import { ApiPaginatedResponse } from 'src/common/decorators/api-paginated-response.decorator';
import { OrganizationDto } from 'src/organizations/dto/organization/organization.dto';
import { PaymentProcessDto } from 'src/payments/dto/payment-process.dto';
import { User, UseUser } from 'src/user/decorators/user.decorator';
import { UserPaymentDto } from 'src/user/dto/user-payment.dto';
import { UserPaymentService } from 'src/user/services/user-payment/user-payment.service';
import {
  Organization,
  UseOrganization,
} from '../../../organizations/decorators/organization.decorator';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('User Payments')
@Controller('user-payments')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class UserPaymentController {
  constructor(private readonly userPaymentService: UserPaymentService) {}

  @Post('/process-payment')
  @ApiOperation({ summary: 'Process payment for unpaid courses' })
  @ApiPaginatedResponse(UserPaymentDto)
  async processUserPayment(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Query() query: PaymentProcessDto,
  ): Promise<UserPaymentDto> {
    return await this.userPaymentService.processPayment(
      organization,
      user,
      query,
    );
  }
}
