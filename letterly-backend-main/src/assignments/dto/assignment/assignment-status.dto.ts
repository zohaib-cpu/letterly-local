import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { AssignmentOverallStatusTypeDto } from './assignment-overall-status-type.dto';
import { SubmissionStatusTypeDto } from '../submission/submission-status-type.dto';
import { SubmissionDto } from '../submission/submission.dto';
import { SimpleUserDto } from '../../../user/dto/simple-user.dto';

export class AssignmentStatusDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  @Type(() => AssignmentOverallStatusTypeDto)
  assignmentOverallStatusType: AssignmentOverallStatusTypeDto;

  @Expose()
  @ApiProperty()
  @Type(() => SubmissionStatusTypeDto)
  submissionStatusType: SubmissionStatusTypeDto;

  @Expose()
  @ApiProperty()
  @Type(() => SubmissionDto)
  latestSubmission?: SubmissionDto;

  @Expose()
  @ApiProperty()
  @Type(() => SubmissionDto)
  latestFeedback?: SubmissionDto;

  @Expose()
  @ApiProperty({ type: () => SimpleUserDto })
  @Type(() => SimpleUserDto)
  user: SimpleUserDto;
}
