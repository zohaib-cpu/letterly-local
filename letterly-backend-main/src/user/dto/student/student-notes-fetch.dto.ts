import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsInt, IsNotEmpty } from 'class-validator';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';

@Expose()
export class StudentNotesFetchDto extends PageFetchWithSearchDto {
  @ApiProperty({ required: true, type: Number })
  @IsInt()
  @IsNotEmpty()
  studentId: number;
}
