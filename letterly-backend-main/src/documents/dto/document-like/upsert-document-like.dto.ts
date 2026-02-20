import { ApiProperty } from '@nestjs/swagger';

export class UpsertDocumentLikeDto {
  @ApiProperty({
    description: 'Total number of likes for the document',
    type: Number,
  })
  count: number;
}
