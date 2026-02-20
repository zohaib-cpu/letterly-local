import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

@Expose()
export class UserEducationalBackgroundDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  educationalSchool: string;

  @ApiProperty()
  @Expose()
  graduationYear: number;

  @ApiPropertyOptional()
  @Expose()
  ageResources?: string;
}
