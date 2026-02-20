import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean } from 'class-validator';

export class UpdateSubscriptionPlanActiveDto {
  @ApiProperty({
    description: 'Whether the subscription plan should be active',
    example: true,
  })
  @IsBoolean()
  active: boolean;
}
