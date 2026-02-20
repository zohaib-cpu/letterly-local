export const FORM_FIELD = {
  COACH_ESSAY: 'essay',
  COACH_SKILLS: 'skills',
  COACH_KNOWLEDGE_POINTS_SCORES: 'knowledgePointScores',
  COACH_KNOWLEDGE_POINTS: 'knowledgePoints',
  PLAGIARISM_DETECTED: 'plagiarismDetected',
  PLAGIARIZED_DATE: 'plagiarizedDate',
  FEEDBACK_COMPLETE: 'feedbackComplete',
  RECOMMENDED_FOR_PUBLICATION: 'recommendedForPublication',
  READY_TO_BE_PUBLISHED_AT: 'readyToBePublishedAt'
} as const

export const FORM_FIELD_NAMES = {
  RUBRIC_TYPE: 'rubricType',
  NAME: 'name',
  GRADE: 'grade',
  TOTAL_GRADE: 'totalGrade',
  KNOWLEDGE_POINT_ID: 'knowledgePointId',
  KNOWLEDGE_POINT: 'knowledgePoint',
  FEEDBACK: 'feedback',
  MAX_GRADE: 'maxGrade',
  SOURCE: 'feedbackKnowledgePointSource'
} as const

export const ESSAY_WORD_COUNT = {
  MIN: 100,
  MAX: 50000
} as const

// TODO: podpiac max z API?
export const GRADE_RANGE = {
  MIN: 0,
  MAX: 100
} as const

export const ERROR_MESSAGES = {
  INVALID_ESSAY_FORMAT: 'Invalid essay format',
  ESSAY_WORD_COUNT: `Essay must be between ${ESSAY_WORD_COUNT.MIN} and ${ESSAY_WORD_COUNT.MAX} words`,
  SKILL_ID_REQUIRED: 'Skill ID is required',
  SKILL_NAME_REQUIRED: 'Skill name is required',
  SKILL_VALUE_REQUIRED: 'Skill value is required',
  KNOWLEDGE_POINT_ID_REQUIRED: 'Knowledge point ID is required',
  GRADE_REQUIRED: 'Grade is required',
  FEEDBACK_REQUIRED: 'Feedback is required',
  PLAGIARISM_DETECTION_REQUIRED: 'Plagiarism detection is required',
  PLAGIARISM_DATE_REQUIRED: 'Plagiarism detection date is required when plagiarism is detected',
  FEEDBACK_COMPLETION_REQUIRED: 'Feedback completion status is required',
  FEEDBACK_INCOMPLETE_WITH_PLAGIARISM: 'Feedback cannot be complete if plagiarism is detected',
  PUBLICATION_RECOMMENDATION_REQUIRED: 'Publication recommendation is required',
  NO_PUBLICATION_WITH_PLAGIARISM: 'Cannot be recommended for publication if plagiarism is detected',
  PUBLICATION_DATE_REQUIRED:
    'Publication recommendation date is required when recommended for publication'
} as const

export const WORD_SPLIT_REGEX = /\s+/

export const REPORT_COACH_TAB_IDS = {
  FEEDBACK: 'feedback',
  KNOWLEDGE_POINTS: 'knowledge-points',
  GRADES: 'grades',
  FLAGS: 'flags'
} as const

export type ReportCoachTabId = (typeof REPORT_COACH_TAB_IDS)[keyof typeof REPORT_COACH_TAB_IDS]

export const REPORT_COACH_TABS = [
  { id: REPORT_COACH_TAB_IDS.FEEDBACK, label: 'Feedback' },
  { id: REPORT_COACH_TAB_IDS.KNOWLEDGE_POINTS, label: 'Knowledge Points' },
  { id: REPORT_COACH_TAB_IDS.GRADES, label: 'Grades' },
  { id: REPORT_COACH_TAB_IDS.FLAGS, label: 'Flags' }
] as const
