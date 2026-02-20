import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsNumber, IsString } from 'class-validator';
import { EncryptedField } from '../../common/decorators/encrypt.decorator';

export class PaymentProcessorDto {
  @ApiProperty({ type: 'number' })
  @IsNumber()
  @Expose()
  id: number;

  @ApiProperty()
  @IsString()
  @Expose()
  paymentProcessorName: string;

  @ApiProperty()
  @IsString()
  @Expose()
  @EncryptedField()
  secretKey: string;

  @ApiProperty()
  @IsString()
  @Expose()
  @EncryptedField()
  webhookSecret: string;
}
