import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class SearchResultDto {
  @Expose()
  @ApiProperty({
    description:
      'The id of the search result (assignment, class, bookmark or other)',
    type: 'number',
  })
  id: number;

  @Expose()
  @ApiProperty({
    description: 'The id of the assignment',
    required: false,
    type: 'number',
  })
  assignmentId?: number | null;

  @Expose()
  @ApiProperty({
    description: 'The id of the class',
    required: false,
    type: 'number',
  })
  classId?: number | null;

  @Expose()
  @ApiProperty({
    description: 'The id of the class topic',
    required: false,
    type: 'number',
  })
  classTopicId?: number | null;

  @Expose()
  @ApiProperty({ description: 'The name of the search result' })
  name: string;

  @Expose()
  @ApiProperty({ description: 'The details of the search result' })
  details?: string | null;

  @Expose()
  @ApiProperty({ description: 'The type of the search result' })
  type: string;

  @Expose()
  @ApiProperty({ description: 'The created date of the search result' })
  createdAt: Date;
}
