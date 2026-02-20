import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

@Expose()
export class AdminUpdatedPaymentDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiPropertyOptional()
  @Expose()
  paymentId?: string | null;

  @ApiPropertyOptional()
  @Expose()
  parentFullName?: string | null;

  @ApiPropertyOptional()
  @Expose()
  parentEmail?: string | null;

  @ApiPropertyOptional()
  @Expose()
  studentFullName: string;

  @ApiPropertyOptional()
  @Expose()
  studentEmail: string;

  @ApiPropertyOptional()
  @Expose()
  programName: string;

  @ApiPropertyOptional()
  @Expose()
  courseName: string;

  @ApiPropertyOptional()
  @Expose()
  className: number;

  @ApiProperty()
  @Expose()
  paymentUSD: number;

  @ApiProperty()
  @Expose()
  paymentDate: Date;

  @ApiProperty()
  @Expose()
  paymentPending: boolean;

  // Promo code
  @ApiPropertyOptional()
  @Expose()
  promoCode?: string | null;

  @ApiProperty()
  @Expose()
  createdAt: Date;
}
