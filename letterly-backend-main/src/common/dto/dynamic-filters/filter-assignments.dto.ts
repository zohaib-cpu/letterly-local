import { ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsNumber, IsOptional } from 'class-validator';
import { PageFetchWithSearchDto } from '../page-fetch-with-search.dto';

@Expose()
export class FilterAssignmentsDto extends PageFetchWithSearchDto {
  @IsOptional()
  @IsNumber()
  @ApiPropertyOptional({
    description: 'The ID of the class to filter assignments by',
  })
  classId?: number;

  @IsOptional()
  @IsNumber()
  @ApiPropertyOptional({
    description: 'The ID of the lesson to filter assignments by',
  })
  lessonId?: number;

  constructor() {
    super();
  }
}
