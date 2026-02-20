import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { SspSearchDto } from '../../common/dto/search.dto';
import { IsNumber } from 'class-validator';

export class SearchClassDto extends SspSearchDto {
  @ApiProperty({
    description: 'The course ID',
    example: 1,
  })
  @IsNumber()
  @Expose()
  courseId: number;
}
