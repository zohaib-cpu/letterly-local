import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsUnique } from '../../common/validators/is-unique.validator';
import { Household } from '../entities/household.entity';

export class CreateHouseholdDto {
  @IsUnique(Household)
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  householdName: string;

  @ApiProperty({ default: 1, description: 'Language ID', type: 'number' })
  @IsNotEmpty()
  @IsNumber()
  languageId: number;
}
