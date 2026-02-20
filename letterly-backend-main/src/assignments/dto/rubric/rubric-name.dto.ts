import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { RubricNameOwnerDto } from './rubric-name-owners.dto';
export class RubricNameDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  rubricName: string;

  @Expose()
  @ApiProperty({ type: 'number' })
  order: number;

  @Expose()
  @ApiPropertyOptional({ type: [RubricNameOwnerDto] })
  owners?: RubricNameOwnerDto[];
}
