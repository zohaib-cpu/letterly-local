import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { PaymentProcessor } from '../entities/payment-processor.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class PaymentProcessorService {
  constructor(
    @InjectRepository(PaymentProcessor)
    private readonly paymentProcessorRepository: Repository<PaymentProcessor>,
  ) {}

  async findPaymentProcessor(
    organizationId: number,
  ): Promise<PaymentProcessor> {
    const paymentProcessor = await this.paymentProcessorRepository.findOne({
      where: { organization: { id: organizationId } },
    });

    if (!paymentProcessor) {
      throw new InternalServerErrorException(
        'Payment processor not found, please contact support',
      );
    }

    return paymentProcessor;
  }
}
