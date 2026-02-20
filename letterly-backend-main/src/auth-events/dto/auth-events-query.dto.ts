import { IsDateString, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
export class AuthEventsQueryDto {
  @ApiProperty({
    description: 'The start date of the range to filter the events',
    required: false,
  })
  @IsOptional()
  @IsDateString()
  dateFrom?: Date;

  @ApiProperty({
    description: 'The end date of the range to filter the events',
    required: false,
  })
  @IsOptional()
  @IsDateString()
  dateTo?: Date;

  @ApiProperty({
    description: 'The organization to filter the events',
    required: false,
  })
  @IsOptional()
  @IsString()
  organization?: string;

  @ApiProperty({
    description: 'The user to filter the events',
    required: false,
  })
  @IsOptional()
  @IsString()
  user?: string;

  @ApiProperty({
    description: 'The event to filter the events',
    required: false,
  })
  @IsOptional()
  @IsString()
  event?: string;

  @ApiProperty({
    description: 'The data to filter the events',
    required: false,
  })
  @IsOptional()
  @IsString()
  data?: string;
}
