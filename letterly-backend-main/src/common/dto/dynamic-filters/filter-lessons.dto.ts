import { ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsNumber, IsOptional } from 'class-validator';
import { PageFetchWithSearchDto } from '../page-fetch-with-search.dto';

@Expose()
export class FilterLessonsDto extends PageFetchWithSearchDto {
  @IsOptional()
  @IsNumber()
  @ApiPropertyOptional({
    description: 'The ID of the class to filter lessons by',
  })
  classId?: number;

  constructor() {
    super();
  }
}
