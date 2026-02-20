import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';

export class SspProgramDto {
  @ApiProperty({
    description: 'The unique identifier of the program',
    example: 1,
  })
  @Transform(({ value }) => Number(value))
  @Expose()
  id: number;

  @ApiProperty({
    description: 'The name of the program',
    example: 'Web Development Bootcamp',
  })
  @Expose()
  programName: string;

  @ApiProperty({
    description: 'The cost of the program in USD',
    example: 999.99,
  })
  @Transform(({ value }) => Number(value))
  @Expose()
  costUSD: number;

  @ApiProperty({
    description: 'Whether the program is a subscription',
    example: true,
  })
  @Expose()
  subscription: boolean;

  @ApiProperty({
    description: 'The start date of the subscription',
    example: '2023-01-01T00:00:00.000Z',
  })
  @Expose()
  subscriptionFrom: Date;

  @ApiProperty({
    description: 'The end date of the subscription',
    example: '2023-01-01T00:00:00.000Z',
  })
  @Expose()
  subscriptionTo: Date;

  @ApiProperty({
    description: 'The order of the program',
    example: 1,
  })
  @Transform(({ value }) => Number(value))
  @Expose()
  order: number;
}
