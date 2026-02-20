import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { EnumDto } from './enum.dto';

export class FiltersAdminDto {
  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public classes: EnumDto[];

  @Expose()
  @ApiProperty({
    type: [EnumDto],
    description: 'Classes with combined Program - Course - Class display names',
  })
  @Type(() => EnumDto)
  public classesWithProgramCourse: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public userLinkStatus: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public coaches: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public coursesClassSelector: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public students: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public lessons: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public assignmentStatus: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public submissionUsageType: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public userTypes: EnumDto[];

  @Expose()
  @ApiProperty({ type: [EnumDto] })
  @Type(() => EnumDto)
  public userRoleTypes: EnumDto[];
}
