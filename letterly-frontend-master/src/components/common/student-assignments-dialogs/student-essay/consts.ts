export const FORM_FIELD = {
  STUDENT_ESSAY: 'essay'
} as const

export const ESSAY_WORD_COUNT = {
  MIN: 100,
  MAX: 50000
} as const

export const ERROR_MESSAGES = {
  INVALID_ESSAY_FORMAT: 'Invalid essay format',
  ESSAY_WORD_COUNT: `Essay must be between ${ESSAY_WORD_COUNT.MIN} and ${ESSAY_WORD_COUNT.MAX} words`
} as const

export const WORD_SPLIT_REGEX = /\s+/

export const STEP_REPORT_TAB_IDS = {
  COMMENTS: 'comments',
  FEEDBACK: 'feedback',
  KNOWLEDGE_POINTS: 'knowledge-points',
  GRADES: 'grades',
  FLAGS: 'flags'
} as const

export type StepReportTabId = (typeof STEP_REPORT_TAB_IDS)[keyof typeof STEP_REPORT_TAB_IDS]

export const STEP_REPORT_TABS = [
  { id: STEP_REPORT_TAB_IDS.COMMENTS, label: 'Comments' },
  { id: STEP_REPORT_TAB_IDS.FEEDBACK, label: 'Feedback' },
  { id: STEP_REPORT_TAB_IDS.KNOWLEDGE_POINTS, label: 'Knowledge Points' },
  { id: STEP_REPORT_TAB_IDS.GRADES, label: 'Grades' },
  { id: STEP_REPORT_TAB_IDS.FLAGS, label: 'Flags' }
] as const
