import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';
import { Transform } from 'class-transformer';
import { PageFetchWithSearchDto } from '../../common/dto/page-fetch-with-search.dto';

export class EnrollmentSearchDto extends PageFetchWithSearchDto {
  // @ApiProperty({ required: false })
  // @IsBoolean()
  // @IsOptional()
  // @Transform(({ obj, key }) => obj[key] === 'true')
  // active?: boolean = null;
}
