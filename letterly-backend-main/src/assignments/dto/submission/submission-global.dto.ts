import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform, Type } from 'class-transformer';
import { AssignmentDto } from '../assignment/assignment.dto';
import { UserDto } from '../../../user/dto/user.dto';
import { SubmissionTypeDto } from './submission-type.dto';

export class SubmissionGlobalDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty({
    description: 'Simplified assignment information',
    type: 'object',
    properties: {
      id: { type: 'number' },
      assignmentName: { type: 'string' },
      publishingAllowed: { type: 'boolean' },
      classTopic: { type: 'object' },
      assignmentStatus: { type: 'object' },
    },
  })
  @Transform(({ obj }) => {
    if (obj.student) {
      return {
        id: obj.assignment.id,
        assignmentName: obj.assignment.assignmentName,
        publishingAllowed: obj.assignment.publishingAllowed,
        classTopic: obj.assignment.classTopic,
        assignmentStatus: obj.assignment.assignmentStatus,
      };
    }
  })
  assignment: Pick<
    AssignmentDto,
    | 'id'
    | 'assignmentName'
    | 'publishingAllowed'
    | 'classTopic'
    | 'assignmentStatus'
  >;

  @Expose()
  @ApiProperty({ type: 'number' })
  @Transform(({ obj }) => {
    if (obj.student) {
      return {
        id: obj.student.id,
        fullUserName: obj.student.fullUserName,
      };
    }
  })
  student: Pick<UserDto, 'id' | 'fullUserName'>;

  @Expose()
  @ApiProperty({ type: 'number' })
  @Type(() => SubmissionTypeDto)
  submissionType: SubmissionTypeDto;

  @Expose()
  @ApiProperty()
  submissionAt: Date;

  @Expose()
  @ApiProperty({ default: false })
  closed: boolean;

  @Expose()
  @ApiProperty({ default: false })
  plagiarized: boolean;

  @Expose()
  @ApiProperty({ default: false })
  readyToBePublished: boolean;

  @Expose()
  @ApiProperty({ required: false })
  publishingDenied?: boolean;

  @Expose()
  @ApiProperty({ default: false })
  published: boolean;

  @Expose()
  coachFullName?: string;
}
