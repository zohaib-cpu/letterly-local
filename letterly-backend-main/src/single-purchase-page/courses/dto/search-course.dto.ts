import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { SspSearchDto } from '../../common/dto/search.dto';
import { IsNumber } from 'class-validator';

export class SearchCourseDto extends SspSearchDto {
  @ApiProperty({
    description: 'The program ID',
    example: 1,
  })
  @IsNumber()
  @Expose()
  programId: number;
}
