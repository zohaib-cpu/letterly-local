import { ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import { IsBoolean, IsOptional } from 'class-validator';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';
import { transformArrayFromString } from '../../../helpers/transform';

@Expose()
export class StudentFetchDto extends PageFetchWithSearchDto {
  @ApiPropertyOptional({ type: [Number] })
  @IsOptional()
  @Transform(transformArrayFromString)
  classIds?: number[];

  @ApiPropertyOptional({ type: [Number] })
  @IsOptional()
  @Transform(transformArrayFromString)
  coachIds?: number[];

  @ApiPropertyOptional({ type: [Number] })
  @IsOptional()
  @Transform(transformArrayFromString)
  assignmentIds?: number[];

  @ApiPropertyOptional({ type: [Number] })
  @IsOptional()
  @Transform(transformArrayFromString)
  assignmentStatusIds?: number[];

  @ApiPropertyOptional({ type: [Number] })
  @IsOptional()
  @Transform(transformArrayFromString)
  userLinkStatus?: number[];

  @ApiPropertyOptional()
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  tutoringClassAssigned?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  householdId?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  @Transform(({ obj, key }) => obj[key] === 'true')
  coachAssigned?: boolean;

  @ApiPropertyOptional({ type: 'number' })
  @IsOptional()
  programId?: number;

  @ApiPropertyOptional({ type: 'number' })
  @IsOptional()
  courseId?: number;

  @ApiPropertyOptional({ type: [Number] })
  @IsOptional()
  @Transform(transformArrayFromString)
  classId?: number[];
}
