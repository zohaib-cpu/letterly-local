import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';
import { transformArrayFromString } from 'src/helpers/transform';
import { ASSIGNMENT_SORT_TYPE } from '../../constants/assignment-sort.constant';

export class AssignmentSearchDto extends PageFetchWithSearchDto {
  @ApiProperty({
    required: false,
    description: 'Optional include tokens; ignored for this endpoint',
  })
  @IsOptional()
  @IsString()
  include?: string;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  assignmentFrom?: string = null;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  assignmentTo?: string = null;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  dueDateFrom?: string = null;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  dueDateTo?: string = null;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  feedbackDateFrom?: string = null;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  feedbackDateTo?: string = null;

  @ApiProperty({ required: false, type: [Number], isArray: true })
  @IsOptional()
  @Transform(transformArrayFromString)
  assignmentStatus?: number[];

  @ApiProperty({ required: false, type: [Number], isArray: true })
  @IsOptional()
  @Transform(transformArrayFromString)
  assignmentProgress?: number[];

  @ApiProperty({ required: false, type: [Number], isArray: true })
  @IsOptional()
  @Transform(transformArrayFromString)
  assignmentType?: number[];

  @ApiProperty({ required: false, type: [Number], isArray: true })
  @IsOptional()
  @Transform(transformArrayFromString)
  classTopic?: number[];

  @ApiProperty({ required: false, type: [Number], isArray: true })
  @IsOptional()
  @Transform(transformArrayFromString)
  student?: number[];

  @ApiProperty({ required: false, type: [Number], isArray: true })
  @IsOptional()
  @Transform(transformArrayFromString)
  coach?: number[];

  @ApiProperty({ required: false, type: [Number], isArray: true })
  @IsOptional()
  @Transform(transformArrayFromString)
  class?: number[];

  @ApiProperty({ required: false, type: [Number], isArray: true })
  @IsOptional()
  @Transform(transformArrayFromString)
  dueDateWeek?: number[];

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  active?: boolean = null;

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  closed?: boolean = null;

  @ApiProperty({
    required: false,
    enum: ASSIGNMENT_SORT_TYPE,
    default: ASSIGNMENT_SORT_TYPE.ORDER,
    enumName: 'ASSIGNMENT_SORT_TYPE',
  })
  @IsEnum(ASSIGNMENT_SORT_TYPE)
  @IsOptional()
  sortType?: ASSIGNMENT_SORT_TYPE = ASSIGNMENT_SORT_TYPE.ORDER;
}
