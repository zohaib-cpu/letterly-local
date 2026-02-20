import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { UserRelationshipTypeDto } from './user-relationship-type.dto';
export class UserLinkTypeDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  code: string;

  @ApiProperty()
  @Expose()
  userLinkType: string;

  @ApiProperty()
  @Expose()
  @Type(() => UserRelationshipTypeDto)
  relationshipType: UserRelationshipTypeDto;

  @ApiProperty()
  @Expose()
  householdMember: boolean;

  @ApiProperty()
  @Expose()
  description: string;
}
