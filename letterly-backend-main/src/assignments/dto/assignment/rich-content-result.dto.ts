import { ApiProperty } from '@nestjs/swagger';

export class ContentAnalysisDto {
  @ApiProperty({
    description: 'Content type (slate-nodes, object, string, etc.)',
  })
  type: string;

  @ApiProperty({ description: 'Whether content has highlighting/comments' })
  hasHighlights: boolean;

  @ApiProperty({ description: 'Number of content nodes/items' })
  nodeCount: number;

  @ApiProperty({ description: 'Content structure description' })
  structure: string;

  @ApiProperty({ description: 'Content richness level (rich, plain, invalid)' })
  richness: string;
}

export class RichContentSubmissionDto {
  @ApiProperty({ description: 'Submission ID' })
  submissionId: number;

  @ApiProperty({ description: 'Assignment ID' })
  assignmentId: number;

  @ApiProperty({ description: 'Assignment name' })
  assignmentName: string;

  @ApiProperty({ description: 'Student ID' })
  studentId: number;

  @ApiProperty({ description: 'Student first name' })
  studentFirstName: string;

  @ApiProperty({ description: 'Student last name' })
  studentLastName: string;

  @ApiProperty({ description: 'Organization ID' })
  organizationId: number;

  @ApiProperty({ description: 'Organization name' })
  organizationName: string;

  @ApiProperty({ description: 'Submission type name' })
  submissionTypeName: string;

  @ApiProperty({ description: 'Submission date' })
  submissionAt: Date;

  @ApiProperty({ description: 'Whether submission is closed' })
  closed: boolean;

  @ApiProperty({ description: 'Whether submission is plagiarized' })
  plagiarized: boolean;

  @ApiProperty({ description: 'Whether feedback is complete' })
  feedbackComplete: boolean;

  @ApiProperty({ description: 'Content analysis', type: ContentAnalysisDto })
  contentAnalysis: ContentAnalysisDto;

  @ApiProperty({ description: 'Admin overview URL for testing' })
  adminUrl: string;
}

export class RichContentAssignmentDto {
  @ApiProperty({ description: 'Assignment ID' })
  assignmentId: number;

  @ApiProperty({ description: 'Assignment name' })
  assignmentName: string;

  @ApiProperty({ description: 'Student ID' })
  studentId: number;

  @ApiProperty({ description: 'Student first name' })
  studentFirstName: string;

  @ApiProperty({ description: 'Student last name' })
  studentLastName: string;

  @ApiProperty({ description: 'Organization ID' })
  organizationId: number;

  @ApiProperty({ description: 'Organization name' })
  organizationName: string;

  @ApiProperty({ description: 'Total number of submissions' })
  totalSubmissions: number;

  @ApiProperty({ description: 'Number of draft submissions' })
  draftCount: number;

  @ApiProperty({ description: 'Number of feedback submissions' })
  feedbackCount: number;

  @ApiProperty({ description: 'Number of submissions with highlights' })
  highlightedSubmissions: number;

  @ApiProperty({ description: 'Latest activity date' })
  latestActivity: Date;

  @ApiProperty({ description: 'Array of submission IDs', type: [Number] })
  submissionIds: number[];

  @ApiProperty({ description: 'Admin overview URL for testing' })
  adminUrl: string;
}

export class RichContentStudentDto {
  @ApiProperty({ description: 'Student ID' })
  studentId: number;

  @ApiProperty({ description: 'Student first name' })
  studentFirstName: string;

  @ApiProperty({ description: 'Student last name' })
  studentLastName: string;

  @ApiProperty({ description: 'Organization ID' })
  organizationId: number;

  @ApiProperty({ description: 'Organization name' })
  organizationName: string;

  @ApiProperty({ description: 'Number of assignments' })
  assignmentCount: number;

  @ApiProperty({ description: 'Total number of submissions' })
  submissionCount: number;

  @ApiProperty({ description: 'Number of submissions with highlights' })
  highlightedSubmissions: number;

  @ApiProperty({ description: 'Number of draft submissions' })
  draftCount: number;

  @ApiProperty({ description: 'Number of feedback submissions' })
  feedbackCount: number;

  @ApiProperty({ description: 'Latest submission date' })
  latestSubmission: Date;

  @ApiProperty({ description: 'Array of assignment IDs', type: [Number] })
  assignmentIds: number[];
}

export class RichContentResultDto {
  @ApiProperty({ description: 'Search mode used' })
  mode: string;

  @ApiProperty({ description: 'Total number of results found' })
  totalResults: number;

  @ApiProperty({ description: 'Search filters applied' })
  filters: {
    withHighlights?: boolean;
    recent?: boolean;
    submissionType?: string;
    studentId?: number;
    limit: number;
  };

  @ApiProperty({
    description: 'Submissions results (when mode=submissions)',
    type: [RichContentSubmissionDto],
    required: false,
  })
  submissions?: RichContentSubmissionDto[];

  @ApiProperty({
    description: 'Assignment results (when mode=assignments)',
    type: [RichContentAssignmentDto],
    required: false,
  })
  assignments?: RichContentAssignmentDto[];

  @ApiProperty({
    description: 'Student results (when mode=students)',
    type: [RichContentStudentDto],
    required: false,
  })
  students?: RichContentStudentDto[];

  @ApiProperty({ description: 'Summary statistics' })
  summary?: {
    totalDrafts: number;
    totalFeedback: number;
    withHighlights: number;
    closedSubmissions: number;
    plagiarizedSubmissions: number;
  };
}
