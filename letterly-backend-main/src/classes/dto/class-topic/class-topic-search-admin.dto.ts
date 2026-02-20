import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsOptional } from 'class-validator';
import { ClassTopicSearchDto } from './class-topic-search.dto';

export class ClassTopicSearchAdminDto extends ClassTopicSearchDto {
  @ApiProperty({ required: false })
  @IsInt()
  @IsOptional()
  coachId?: number = null;
}
