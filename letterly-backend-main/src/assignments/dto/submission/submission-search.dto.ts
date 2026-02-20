import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsBoolean, IsDateString, IsOptional } from 'class-validator';
import { transformArrayFromString } from 'src/helpers/transform';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';

export class SubmissionSearchDto extends PageFetchWithSearchDto {
  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  lastUpdatedFrom?: string = null;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  lastUpdatedTo?: string = null;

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
  classTopic?: number[];

  @ApiProperty({ required: false, type: [Number], isArray: true })
  @IsOptional()
  @Transform(transformArrayFromString)
  class?: number[];

  @ApiProperty({ required: false, type: [Number], isArray: true })
  @IsOptional()
  @Transform(transformArrayFromString)
  classWithProgramCourse?: number[];

  @ApiProperty({ required: false, type: [Number], isArray: true })
  @IsOptional()
  @Transform(transformArrayFromString)
  submissionUsageType?: number[];

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  allowedForPublication?: boolean = null;

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  acceptedForPublication?: boolean = null;

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  completed?: boolean = null;

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  approvedForPublication?: boolean = null;

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  published?: boolean = null;
}
