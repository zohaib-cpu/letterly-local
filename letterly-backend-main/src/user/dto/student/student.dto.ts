import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { CoachDto } from '../coach.dto';
import { HouseholdDto } from '../household.dto';
import { UserNoteDto } from '../user-note.dto';
import { UserLinkStatusDto } from '../user-link-status.dto';

export class AdminStudentDto {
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

  @ApiProperty({ type: 'number' })
  @Expose()
  age: number;

  @ApiProperty()
  @Expose()
  dateOfBirth: Date;

  @ApiProperty({ type: () => CoachDto })
  @Type(() => CoachDto)
  @Expose()
  coaches: CoachDto[];

  @Expose()
  classStats: {
    activeClassCount: number;
    totalEnrolledCount: number;
  };

  @ApiProperty({ type: 'number' })
  @Expose()
  householdStudentCount: number;

  @ApiProperty({ type: () => HouseholdDto })
  @Type(() => HouseholdDto)
  @Expose()
  household: HouseholdDto;

  @ApiProperty()
  @Expose()
  suffix: string;

  @ApiProperty()
  @Expose()
  fullUserName: string;

  @ApiProperty({ type: () => UserNoteDto, isArray: true })
  @Type(() => UserNoteDto)
  @Expose()
  notes: UserNoteDto[];

  @ApiProperty({ type: () => UserLinkStatusDto })
  @Type(() => UserLinkStatusDto)
  @Expose()
  userLinkStatus: UserLinkStatusDto;

  @ApiProperty()
  @Expose()
  tutoringClassAssigned: boolean;

  @ApiProperty()
  @Expose()
  flagged: boolean;

  @ApiProperty()
  @Expose()
  active: boolean;

  @ApiProperty()
  @Expose()
  createdAt: Date;

  @ApiProperty()
  @Expose()
  updatedAt: Date;
}
