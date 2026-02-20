import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { LanguageDto } from '../../../languages/dto/language/language.dto';
import { SimpleCourseDto } from '../course/simple-course.dto';

export class ProgramDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty({ type: 'number' })
  @Expose()
  order: number;

  @ApiProperty()
  @Expose()
  programName: string;

  @ApiProperty()
  @Expose()
  @Type(() => LanguageDto)
  language: LanguageDto;

  @ApiProperty({ type: () => SimpleCourseDto, isArray: true })
  @Type(() => SimpleCourseDto)
  @Expose()
  courses?: SimpleCourseDto[];

  @ApiProperty({ type: 'number' })
  @Expose()
  costUSD: number;

  @ApiProperty()
  @Expose()
  subscription: boolean;

  @ApiPropertyOptional()
  @Expose()
  subscriptionFrom?: Date | null;

  @ApiPropertyOptional()
  @Expose()
  subscriptionTo?: Date | null;

  @ApiProperty()
  @Expose()
  createdAt: Date;

  @ApiProperty()
  @Expose()
  updatedAt: Date;
}
