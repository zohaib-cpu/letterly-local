import { ApiProperty } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  ValidateBy,
} from 'class-validator';
import { transformArrayFromString } from 'src/helpers/transform';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';
import { ASSIGNMENT_SORT_TYPE } from '../../constants/assignment-sort.constant';

const VALID_INCLUDE_VALUES = [
  'status',
  'latestSubmission',
  'latestFeedback',
  'progress',
  'class',
  'coaches',
] as const;

const VALID_INCLUDE_VALUES_LOWER = VALID_INCLUDE_VALUES.map((v) =>
  v.toLowerCase(),
);

function IsValidInclude() {
  return ValidateBy({
    name: 'isValidInclude',
    validator: {
      validate: (value: string) => {
        if (!value || value.trim() === '') return true; // Optional field
        const tokens = value
          .split(',')
          .map((s) => s.trim().toLowerCase())
          .filter(Boolean);
        return tokens.every((token) =>
          VALID_INCLUDE_VALUES_LOWER.includes(token),
        );
      },
      defaultMessage: () =>
        `include must contain only valid values: ${VALID_INCLUDE_VALUES.join(', ')}`,
    },
  });
}

export class AssignmentAdminSearchDto extends PageFetchWithSearchDto {
  @ApiProperty({
    required: false,
    description:
      'Comma-separated list of includes: status, latestSubmission, latestFeedback, progress, class',
    example: 'status,latestSubmission',
  })
  @IsOptional()
  @IsString()
  @IsValidInclude()
  include?: string;

  @ApiProperty({
    required: false,
    description: 'Filter by specific assignment ID',
  })
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  assignmentId?: number;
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

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  lastUpdatedDateFrom?: string = null;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  lastUpdatedDateTo?: string = null;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  createdAtFrom?: string = null;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  createdAtTo?: string = null;

  @ApiProperty({ required: false, type: [Number] })
  @IsOptional()
  @Transform(transformArrayFromString)
  assignmentType?: number[];

  @ApiProperty({ required: false, type: [Number] })
  @IsOptional()
  @Transform(transformArrayFromString)
  assignmentOverallStatusType?: number[];

  @ApiProperty({ required: false, type: [Number] })
  @IsOptional()
  @Transform(transformArrayFromString)
  classTopic?: number[];

  @ApiProperty({ required: false, type: [Number], isArray: true })
  @IsOptional()
  @Transform(transformArrayFromString)
  class?: number[];

  @ApiProperty({ required: false, type: [Number], isArray: true })
  @IsOptional()
  @Transform(transformArrayFromString)
  student?: number[];

  @ApiProperty({ required: false, type: [Number], isArray: true })
  @IsOptional()
  @Transform(transformArrayFromString)
  coach?: number[];

  @ApiProperty({ required: false, type: [Number] })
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
