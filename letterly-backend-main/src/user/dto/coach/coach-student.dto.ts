import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { Expose } from 'class-transformer';

class RelationshipDto {
  @Expose()
  @ApiProperty({
    description: 'Type of relationship between coach and student',
    example: 'Class Coach',
  })
  type: string;

  @Expose()
  @ApiProperty({
    description: 'Color key for UI representation',
    example: 'class-coach',
  })
  colorKey: string;

  @Expose()
  @ApiProperty({
    description: 'Classes associated with this relationship type',
    type: [String],
  })
  classes: string[];

  @Expose()
  @ApiProperty({
    description: 'Lessons associated with this relationship type',
    type: [String],
  })
  lessons: string[];
}

export class AdminCoachStudentDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  firstName: string;

  @ApiProperty({ required: false, nullable: true })
  @Expose()
  middleName?: string;

  @ApiProperty()
  @Expose()
  lastName: string;

  @ApiProperty({
    description: 'User email',
  })
  @Expose()
  email: string;

  @ApiProperty({
    description: 'Full name of the user',
  })
  @Expose()
  fullUserName: string;

  @ApiProperty({
    description: 'Different types of relationships between coach and student',
    type: [RelationshipDto],
  })
  @Expose()
  @Type(() => RelationshipDto)
  relationships: RelationshipDto[];

  @ApiProperty()
  @Expose()
  suffix?: string;

  @ApiProperty()
  @Expose()
  createdAt?: Date;

  @ApiProperty()
  @Expose()
  updatedAt?: Date;
}
