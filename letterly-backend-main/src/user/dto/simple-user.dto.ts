import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';

export class SimpleUserDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiHideProperty()
  @Exclude()
  platformId: number;

  @ApiHideProperty()
  cognitoId: string;

  @ApiHideProperty()
  cognitoUsername: string;

  @ApiProperty()
  @Expose()
  firstName: string;

  @ApiProperty({ required: false, nullable: true })
  @Expose()
  middleName?: string;

  @ApiProperty()
  @Expose()
  lastName: string;

  @ApiProperty()
  @Expose()
  suffix: string;

  @ApiProperty()
  @Expose()
  fullUserName: string;

  @ApiProperty({ description: 'User email address' })
  @Expose()
  email: string;

  @ApiProperty({ description: 'Assigned coach name', required: false })
  @Expose()
  coachName?: string;
}
