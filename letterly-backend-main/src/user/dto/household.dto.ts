import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class HouseholdDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @Expose()
  @ApiProperty()
  householdName: string;
}
