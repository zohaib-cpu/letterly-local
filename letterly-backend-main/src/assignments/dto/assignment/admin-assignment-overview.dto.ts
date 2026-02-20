import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { DocumentDto } from '../../../documents/dto/document/document.dto';
import { FeedbackGradeDto } from '../feedback/feedback-grade.dto';
import { FeedbackKnowledgePointDto } from '../feedback/feedback-knowledge-point.dto';

export class AdminAssignmentOverviewDto {
  @ApiProperty({ description: 'Assignment ID' })
  @Expose()
  assignmentId: string;

  @ApiProperty({ description: 'Assignment title' })
  @Expose()
  title: string;

  @ApiProperty({ description: 'Assignment type (ESSAY, WORKSHEET, LESSON)' })
  @Expose()
  assignmentType: string;

  @ApiProperty({
    description: 'Assignment classification (code and display name)',
  })
  @Expose()
  assignmentClassification?: {
    id: string;
    code: string;
    name: string;
  };

  @ApiProperty({
    description: 'Assignment overall status (Draft 1, Feedback Received, etc.)',
  })
  @Expose()
  assignmentStatus: string;

  @ApiProperty({
    description:
      'Whether assignment is effectively complete from student/coach perspective (Done status)',
    example: true,
  })
  @Expose()
  isEffectivelyComplete: boolean;

  @ApiProperty({
    description:
      'Current round calculated using same logic as student/coach views (max of submission and feedback rounds)',
    example: 2,
  })
  @Expose()
  currentRoundConsistent: number;

  @ApiProperty({
    description: 'Round progress display matching student/coach views',
    example: '2/3 Rounds',
  })
  @Expose()
  roundProgressDisplay: string;

  @ApiProperty({ description: 'Student assigned to this assignment' })
  @Expose()
  assignee: {
    id: string;
    name: string;
  };

  @ApiProperty({ description: 'Course information' })
  @Expose()
  course: {
    id: string;
    name: string;
  };

  @ApiProperty({ description: 'Assignment due date', nullable: true })
  @Expose()
  dueAt: string | null;

  @ApiProperty({ description: 'Assignment submission date', nullable: true })
  @Expose()
  submittedAt: string | null;

  @ApiProperty({ description: 'Assignment graded date', nullable: true })
  @Expose()
  gradedAt: string | null;

  @ApiProperty({
    description: 'Student submission status with code, text, and color',
    example: {
      code: 'SUBMITTED_ON_TIME',
      text: 'Submitted On Time',
      color: 'green',
    },
  })
  @Expose()
  submissionStatus: {
    code: string;
    text: string;
    color: 'green' | 'red' | 'orange' | 'blue';
  };

  @ApiProperty({
    description: 'Coach feedback status with code, text, and color',
    example: {
      code: 'AWAITING_GRADING',
      text: 'Awaiting Grading',
      color: 'blue',
    },
  })
  @Expose()
  feedbackStatus: {
    code: string;
    text: string;
    color: 'green' | 'red' | 'orange' | 'blue';
  };

  @ApiProperty({ description: 'Days until due date', nullable: true })
  @Expose()
  daysUntilDue?: number;

  @ApiProperty({ description: 'Days overdue', nullable: true })
  @Expose()
  daysOverdue?: number;

  @ApiProperty({
    description:
      'Days submitted early (negative) or late (positive). Undefined if not submitted.',
    nullable: true,
  })
  @Expose()
  daysSubmittedEarlyLate?: number;

  @ApiProperty({
    description:
      'Days graded early (negative) or late (positive). Undefined if not graded.',
    nullable: true,
  })
  @Expose()
  daysGradedEarlyLate?: number;

  @ApiProperty({
    description:
      'Days since feedback period started (when student submitted). Undefined if not submitted.',
    nullable: true,
  })
  @Expose()
  daysSinceFeedbackPeriodStarted?: number;

  @ApiProperty({
    description: 'Confidence score for on-track status',
    nullable: true,
  })
  @Expose()
  onTrackConfidence?: number;

  @ApiProperty({
    description: 'Coach feedback timing for this specific assignment',
    nullable: true,
  })
  @Expose()
  coachFeedbackTiming?: {
    feedbackPeriodStartedAt: string | null; // When student submitted (feedback period started)
    turnaroundDaysAvailable: number; // Days coach has to provide feedback
    isOnTime: boolean | null; // Whether feedback was completed on time (null if not graded yet)
    daysRemaining?: number; // Days remaining to provide feedback (if not graded yet)
    feedbackClosed: boolean; // Whether feedback submission is closed
    feedbackClosedAt: string | null; // When feedback was closed/submitted
  };

  @ApiProperty({ description: 'Recent activity timeline', type: 'array' })
  @Expose()
  activity: Array<{
    at: string;
    actor: string;
    type: string;
    details: string;
  }>;

  @ApiProperty({
    description: 'Submissions overview for tracking program progress',
    nullable: true,
  })
  @Expose()
  submissionsOverview?: {
    totalSubmissions: number;
    latestSubmission?: {
      id: number;
      submissionAt: string;
      submissionDueAt?: string; // When the student submission was due (assignment due date)
      feedbackDueAt?: string; // When coach feedback was due (based on turnaround time)
      wordCount: number;
      followedInstructions: boolean;
      onTimeSubmission: boolean;
      // Detailed timing information
      completedOnTime: boolean; // Whether submission was completed on time
      daysCompletedEarlyLate: number; // Negative = early, positive = late
      plagiarized: boolean;
      plagiarizedDate?: string;
      processingComplete: boolean;
      processingStartedAt?: string;
      feedbackComplete: boolean;
    };
    allSubmissions?: Array<{
      id: number;
      submissionAt: string;
      submissionType: string;
      submissionRound: number;
      wordCount: number;
      contentPreview: string;
      fullContent: string;
      rawContent: any; // Raw autosaveContent for RichTextDisplay component
      followedInstructions: boolean;
      onTimeSubmission: boolean;
      // Detailed timing information
      completedOnTime: boolean; // Whether submission was completed on time
      daysCompletedEarlyLate: number; // Negative = early, positive = late
      plagiarized: boolean;
      plagiarizedDate?: string;
      processingComplete: boolean;
      processingStartedAt?: string;
      feedbackComplete: boolean;
      feedback?: {
        complete: boolean;
        feedbackCompleteReason?: string;
        feedbackAt?: string;
        knowledgePointsCount: number;
        gradesCount: number;
        // Legacy simplified format for backward compatibility
        knowledgePoints?: Array<{
          id: number;
          name: string;
          feedback: string;
          sequenceOfText?: number;
          paragraphNumber?: number;
        }>;
        grades?: Array<{
          id: number;
          rubricType: string;
          grade: number;
          maxGrade: number;
          feedback?: string;
        }>;
      };
      // Enhanced complete feedback data for admin viewing
      detailedFeedback?: {
        feedbackKnowledgePoints: FeedbackKnowledgePointDto[];
        feedbackGrades: FeedbackGradeDto[];
        comments: Array<{
          id: number;
          text: string;
          author: {
            id: number;
            name: string;
            type: 'STUDENT' | 'COACH' | 'AI' | 'ADMIN';
          };
          knowledgePoint?: {
            id: number;
            code: string;
            knowledgePointName: string;
            knowledgePointClassification?: {
              id: number;
              code: string;
              knowledgePointClassificationName: string;
              order: number;
            };
            order: number;
          };
          sequenceOfText?: string;
          status: 'ACTIVE' | 'RESOLVED' | 'ARCHIVED';
          createdAt: string;
          updatedAt?: string;
        }>;
        flags: Array<{
          type:
            | 'PLAGIARISM'
            | 'READY_TO_PUBLISH'
            | 'PUBLISHING_DENIED'
            | 'QUALITY_CONCERN';
          status: boolean;
          reason?: string;
          setBy: {
            id: number;
            name: string;
            type: 'COACH' | 'ADMIN' | 'SYSTEM';
          };
          setAt: string;
          resolvedAt?: string;
          resolutionNotes?: string;
        }>;
        workflow: {
          currentStatus: string;
          lastUpdated: string;
          processingStage:
            | 'SUBMITTED'
            | 'PROCESSING'
            | 'FEEDBACK_GENERATED'
            | 'GRADED'
            | 'RETURNED';
          nextAction?: string;
        };
      };
      closed: boolean;
      // Enhanced document support for worksheet assignments
      documents?: DocumentDto[]; // Student uploaded documents (for worksheet drafts)
      feedbackDocuments?: DocumentDto[]; // Coach feedback documents (for worksheet feedback)
    }>;
    progressMetrics: {
      instructionCompliance: number; // Percentage 0-100
      studentInstructionCompliance: number; // Percentage 0-100 for student submissions only
      coachInstructionCompliance: number; // Percentage 0-100 for coach feedback only
      averageWordCount: number;
      onTimeStudentSubmissionRate: number; // Percentage 0-100 for student submissions only
      onTimeCoachFeedbackRate: number; // Percentage 0-100 for coach feedback only
      studentSubmissionTiming: {
        assignedAt: string | null; // When the assignment was assigned
        completedOnTime: boolean; // Whether the submission was completed on time
        daysCompletedEarlyLate: number; // Negative = early, positive = late
        plagiarized: boolean;
        plagiarizedDate?: string;
        processingComplete: boolean;
        feedbackComplete: boolean;
      };
      // Coach feedback timing for this specific assignment
      coachFeedbackTiming: {
        feedbackPeriodStartedAt: string | null; // When student submitted (feedback period started)
        turnaroundDaysAvailable: number; // Days coach has to provide feedback
        isOnTime: boolean | null; // Whether feedback was completed on time (null if not graded yet)
        daysRemaining?: number; // Days remaining to provide feedback (if not graded yet)
      };
      plagiarismFlags: number;
      totalAssignmentsCompleted: number;
    };
    assignmentRequirements: {
      instructions: string;
      estimatedWordCount?: number;
      dueDate: string;
      maxRounds: number;
    };
  };

  @ApiProperty({
    description:
      'Optional diagnostics about missing expected status records or other inconsistencies',
    required: false,
  })
  @Expose()
  diagnostics?: {
    missingAssignmentStatus?: boolean;
    requestedStudentId?: string;
  };

  @ApiProperty({
    description:
      'All available knowledge points for this assignment context (for comment display)',
    type: 'array',
    required: false,
  })
  @Expose()
  availableKnowledgePoints?: Array<{
    id: number;
    code: string;
    knowledgePointName: string;
    knowledgePointClassification: {
      id: number;
      knowledgePointClassificationName: string;
      order: number;
    };
    order: number;
  }>;
}
