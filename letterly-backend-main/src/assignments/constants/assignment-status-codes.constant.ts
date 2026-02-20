/**
 * Centralized assignment status codes and mappings
 * This provides a single source of truth for all assignment status handling
 */

// =============================================================================
// STATUS CODES
// =============================================================================

/** Student submission status codes */
export const STUDENT_STATUS_CODES = {
  SUBMITTED_ON_TIME: 'SUBMITTED_ON_TIME',
  SUBMITTED_LATE: 'SUBMITTED_LATE',
  SUBMISSION_DUE_SOON: 'SUBMISSION_DUE_SOON',
  AWAITING_SUBMISSION: 'AWAITING_SUBMISSION',
} as const;

/** Coach feedback status codes */
export const COACH_STATUS_CODES = {
  GRADED_ON_TIME: 'GRADED_ON_TIME',
  GRADED_LATE: 'GRADED_LATE',
  GRADING_DUE_SOON: 'GRADING_DUE_SOON',
  AWAITING_GRADING: 'AWAITING_GRADING',
  GRADING_OVERDUE: 'GRADING_OVERDUE',
} as const;

// =============================================================================
// TYPE DEFINITIONS
// =============================================================================

export type StudentStatusCode =
  (typeof STUDENT_STATUS_CODES)[keyof typeof STUDENT_STATUS_CODES];
export type CoachStatusCode =
  (typeof COACH_STATUS_CODES)[keyof typeof COACH_STATUS_CODES];

export interface StatusObject {
  code: string;
  text: string;
  color: 'green' | 'red' | 'orange' | 'blue';
}

// =============================================================================
// STATUS MAPPINGS
// =============================================================================

/** Student status mappings */
export const STUDENT_STATUS_MAP: Record<StudentStatusCode, StatusObject> = {
  [STUDENT_STATUS_CODES.SUBMITTED_ON_TIME]: {
    code: STUDENT_STATUS_CODES.SUBMITTED_ON_TIME,
    text: 'Submitted On Time',
    color: 'green',
  },
  [STUDENT_STATUS_CODES.SUBMITTED_LATE]: {
    code: STUDENT_STATUS_CODES.SUBMITTED_LATE,
    text: 'Submitted Late',
    color: 'red',
  },
  [STUDENT_STATUS_CODES.SUBMISSION_DUE_SOON]: {
    code: STUDENT_STATUS_CODES.SUBMISSION_DUE_SOON,
    text: 'Submission Due Soon',
    color: 'orange',
  },
  [STUDENT_STATUS_CODES.AWAITING_SUBMISSION]: {
    code: STUDENT_STATUS_CODES.AWAITING_SUBMISSION,
    text: 'Awaiting Submission',
    color: 'blue',
  },
};

/** Coach status mappings */
export const COACH_STATUS_MAP: Record<CoachStatusCode, StatusObject> = {
  [COACH_STATUS_CODES.GRADED_ON_TIME]: {
    code: COACH_STATUS_CODES.GRADED_ON_TIME,
    text: 'Graded On Time',
    color: 'green',
  },
  [COACH_STATUS_CODES.GRADED_LATE]: {
    code: COACH_STATUS_CODES.GRADED_LATE,
    text: 'Graded Late',
    color: 'red',
  },
  [COACH_STATUS_CODES.GRADING_DUE_SOON]: {
    code: COACH_STATUS_CODES.GRADING_DUE_SOON,
    text: 'Grading Due Soon',
    color: 'orange',
  },
  [COACH_STATUS_CODES.AWAITING_GRADING]: {
    code: COACH_STATUS_CODES.AWAITING_GRADING,
    text: 'Awaiting Grading',
    color: 'blue',
  },
  [COACH_STATUS_CODES.GRADING_OVERDUE]: {
    code: COACH_STATUS_CODES.GRADING_OVERDUE,
    text: 'Grading Overdue',
    color: 'red',
  },
};

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

/**
 * Get student status object by code
 */
export function getStudentStatus(code: StudentStatusCode): StatusObject {
  return STUDENT_STATUS_MAP[code];
}

/**
 * Get coach status object by code
 */
export function getCoachStatus(code: CoachStatusCode): StatusObject {
  return COACH_STATUS_MAP[code];
}

/**
 * Get all student status options
 */
export function getAllStudentStatuses(): StatusObject[] {
  return Object.values(STUDENT_STATUS_MAP);
}

/**
 * Get all coach status options
 */
export function getAllCoachStatuses(): StatusObject[] {
  return Object.values(COACH_STATUS_MAP);
}
