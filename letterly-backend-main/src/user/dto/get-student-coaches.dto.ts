import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class CoachRelationshipDto {
  @Expose()
  @ApiProperty({ description: 'Type of coaching relationship' })
  type: string;

  @Expose()
  @ApiProperty({ description: 'Color key for UI display' })
  colorKey: string;

  @Expose()
  @ApiProperty({ description: 'Classes in this relationship', type: [String] })
  classes: string[];

  @Expose()
  @ApiProperty({ description: 'Lessons in this relationship', type: [String] })
  lessons: string[];
}

export class GetStudentCoachesDto {
  @ApiProperty({ type: 'number' })
  id: number;

  @ApiProperty()
  firstName: string;

  @ApiProperty({ required: false, nullable: true })
  middleName?: string;

  @ApiProperty()
  lastName: string;

  @ApiProperty()
  suffix: string;

  @ApiProperty()
  fullUserName: string;

  @ApiProperty({ required: false, nullable: true })
  bioDescription?: string;

  @Expose()
  @ApiProperty({
    required: false,
    nullable: true,
    description: 'Profile picture (direct url)',
  })
  profilePicture?: string;

  @Expose()
  @ApiProperty({
    description: 'Primary coach relationship type',
    required: false,
  })
  coachType?: string;

  @Expose()
  @ApiProperty({
    type: [CoachRelationshipDto],
    description: 'Detailed information about coach relationships',
    required: false,
  })
  relationships?: CoachRelationshipDto[];
}
