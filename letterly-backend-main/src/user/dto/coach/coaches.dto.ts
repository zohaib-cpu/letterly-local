import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { CoachDto } from './../coach.dto';

class CoachWithLabelDto {
  @ApiProperty()
  @Expose()
  label: string;

  @ApiProperty()
  @Type(() => CoachDto)
  @Expose()
  value: CoachDto;

  @ApiProperty()
  @Expose()
  isEffective: boolean;
}

export class CoachesDto {
  @ApiProperty()
  @Type(() => CoachWithLabelDto)
  @Expose()
  studentClassCoach: CoachWithLabelDto;

  @ApiProperty()
  @Type(() => CoachWithLabelDto)
  @Expose()
  classCoach: CoachWithLabelDto;

  @ApiPropertyOptional()
  @Type(() => CoachWithLabelDto)
  @Expose()
  lessonCoach?: CoachWithLabelDto;

  @ApiProperty()
  @Type(() => CoachWithLabelDto)
  @Expose()
  userCoach: CoachWithLabelDto;
}
