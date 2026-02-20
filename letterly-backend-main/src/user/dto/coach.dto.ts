import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class CoachDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @Expose()
  @ApiProperty()
  firstName: string;

  @Expose()
  @ApiProperty({ required: false, nullable: true })
  middleName?: string;

  @Expose()
  @ApiProperty()
  lastName: string;

  @Expose()
  @ApiProperty()
  suffix: string;

  @Expose()
  @ApiProperty()
  fullUserName: string;

  @Expose()
  @ApiProperty({ required: false, nullable: true })
  bioDescription?: string;

  @Expose()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Profile picture (direct url)',
  })
  profilePicture?: string;
}
