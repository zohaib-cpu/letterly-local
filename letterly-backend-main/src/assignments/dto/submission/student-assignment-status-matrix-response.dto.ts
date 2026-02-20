import { ApiProperty } from '@nestjs/swagger';
import { SimpleUserDto } from '../../../user/dto/simple-user.dto';
import { AssignmentDto } from '../assignment/assignment.dto';

export class StudentAssignmentStatusDto {
  @ApiProperty({
    description: 'Student ID',
    example: 123,
  })
  studentId: number;

  @ApiProperty({
    description: 'Assignment ID',
    example: 456,
  })
  assignmentId: number;

  @ApiProperty({
    description: 'Current status of the assignment for this student',
    example: 'Draft 1',
    enum: [
      'Not Started',
      'Draft 1',
      'Feedback 1',
      'Draft 2',
      'Feedback 2',
      'Draft 3',
      'Completed',
      'To Be Published',
      'Published',
      'Plagiarized',
    ],
  })
  status: string;

  @ApiProperty({
    description: 'Whether the assignment has been submitted',
    example: true,
  })
  hasSubmission: boolean;

  @ApiProperty({
    description: 'Whether feedback is complete for the latest submission',
    example: false,
  })
  feedbackComplete: boolean;

  @ApiProperty({
    description: 'Latest submission date',
    example: '2024-01-15T10:30:00Z',
    required: false,
  })
  latestSubmissionAt?: Date;

  @ApiProperty({
    description: 'Number of submissions for this assignment',
    example: 2,
  })
  submissionCount: number;
}

export class StudentAssignmentStatusMatrixResponseDto {
  @ApiProperty({
    description: 'Array of students included in the matrix',
    type: [SimpleUserDto],
  })
  students: SimpleUserDto[];

  @ApiProperty({
    description: 'Array of assignments included in the matrix',
    type: [AssignmentDto],
  })
  assignments: AssignmentDto[];

  @ApiProperty({
    description: 'Matrix of student assignment statuses',
    type: [StudentAssignmentStatusDto],
  })
  statusMatrix: StudentAssignmentStatusDto[];
}
