import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
export class UserRelationshipTypeDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  code: string;

  @ApiProperty()
  @Expose()
  relationshipType: string;

  @ApiProperty()
  @Expose()
  description: string;
}
