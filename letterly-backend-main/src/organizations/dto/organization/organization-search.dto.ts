import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';
import { Transform } from 'class-transformer';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';

export class OrganizationSearchDto extends PageFetchWithSearchDto {
  @ApiPropertyOptional({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  isTemplate?: boolean = null;

  @ApiPropertyOptional({})
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  active?: boolean = null;
}
