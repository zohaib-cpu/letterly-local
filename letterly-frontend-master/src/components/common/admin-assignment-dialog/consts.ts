export const FORM_FIELD = {
  // common
  TITLE: 'title',
  CLASS_TOPIC: 'class_topic',
  CLASS: 'class',
  DUE_DATE: 'due_date',
  DUE_DATE_TIME: 'due_date_time',
  STATUS: 'status',
  ASSIGNMENT_TYPE: 'assignment_type',
  ASSIGNMENT_CLASSIFICATION: 'assignment_classification',
  PUBLISHING_ALLOWED: 'publishing_allowed',
  DIFFICULTY_LEVEL: 'difficulty_level',
  TURN_AROUND_TIME: 'turn_around_time',
  ESSAY_WORD_LIMIT_MIN: 'essay_word_limit_min',
  ESSAY_WORD_LIMIT_MAX: 'essay_word_limit_max',
  TOTAL_ROUNDS: 'total_rounds',
  DESCRIPTION: 'description',
  INSTRUCTIONS: 'instructions',
  RUBRIC: 'rubric',
  STUDENT_FILES: 'student_files',
  COACH_FILES: 'coach_files',
  ORDER: 'order',
  DOCUMENT_TAGS: 'documentTags',
  // essay specific fields
  ESSAY_TYPE: 'essay_type',
  ESSAY_JOURNAL_TIME: 'essay_journal_time',
  ESSAY_WRITING_PROMPT_TIME: 'essay_writing_prompt_time',
  ESSAY_ALLOWED_FOR_PUBLICATION: 'essay_allowed_for_publication',
  ASSIGNMENT_ACTIVE: 'assignment_active',
  IS_FREE: 'is_free'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.TITLE]: 'Title',
  [FORM_FIELD.DUE_DATE]: 'Due date',
  [FORM_FIELD.DUE_DATE_TIME]: 'Due time',
  [FORM_FIELD.STATUS]: 'Status',
  [FORM_FIELD.ASSIGNMENT_TYPE]: 'Assignment type',
  [FORM_FIELD.DIFFICULTY_LEVEL]: 'Difficulty level',
  [FORM_FIELD.CLASS]: 'Class',
  [FORM_FIELD.CLASS_TOPIC]: 'Class Topic',
  [FORM_FIELD.ASSIGNMENT_CLASSIFICATION]: 'Assignment Classification',
  [FORM_FIELD.ESSAY_WORD_LIMIT_MIN]: 'Essay word limit min',
  [FORM_FIELD.ESSAY_WORD_LIMIT_MAX]: 'Essay word limit max',
  [FORM_FIELD.TURN_AROUND_TIME]: 'Turn around time (hours)',
  [FORM_FIELD.TOTAL_ROUNDS]: 'Total rounds',
  [FORM_FIELD.DESCRIPTION]: 'Description',
  [FORM_FIELD.ORDER]: 'Order',
  [FORM_FIELD.INSTRUCTIONS]: 'Instructions',
  [FORM_FIELD.RUBRIC]: 'Rubric Name',
  [FORM_FIELD.STUDENT_FILES]: 'Student files',
  [FORM_FIELD.COACH_FILES]: 'Coach files',
  [FORM_FIELD.ESSAY_TYPE]: 'Essay type',
  [FORM_FIELD.ESSAY_JOURNAL_TIME]: 'Journal time',
  [FORM_FIELD.ESSAY_WRITING_PROMPT_TIME]: 'Writing prompt time',
  [FORM_FIELD.ESSAY_ALLOWED_FOR_PUBLICATION]: 'Allowed for publication',
  [FORM_FIELD.ASSIGNMENT_ACTIVE]: 'Active',
  [FORM_FIELD.IS_FREE]: 'Free'
} as const

// Video-specific labels for duration fields
export const VIDEO_FORM_LABEL = {
  [FORM_FIELD.ESSAY_WORD_LIMIT_MIN]: 'Video duration minimum (mm:ss) - Min: 00:05',
  [FORM_FIELD.ESSAY_WORD_LIMIT_MAX]: 'Video duration maximum (mm:ss) - Max: 10:00'
} as const

export const ERROR_MESSAGES = {
  FUTURE_DATE_REQUIRED: 'Invalid date - must be in the future',
  FILE_VALIDATION_FAILED: 'File validation failed',
  FIELD_REQUIRED: 'This field is required',
  VIDEO_DURATION_FORMAT: 'Please enter duration in mm:ss format (e.g., 02:30)',
  VIDEO_DURATION_RANGE: 'Video duration must be between 00:05 and 10:00'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.TITLE]: 'Enter title',
  [FORM_FIELD.CLASS_TOPIC]: 'Select class topic',
  [FORM_FIELD.CLASS]: 'Select class',
  [FORM_FIELD.DUE_DATE]: 'Select due date',
  [FORM_FIELD.DUE_DATE_TIME]: 'Select time',
  [FORM_FIELD.STATUS]: 'Select status',
  [FORM_FIELD.ASSIGNMENT_TYPE]: 'Select assignment type',
  [FORM_FIELD.ASSIGNMENT_CLASSIFICATION]: 'Select Assignment Classification',
  [FORM_FIELD.PUBLISHING_ALLOWED]: 'Select publishing permission',
  [FORM_FIELD.DIFFICULTY_LEVEL]: 'Select difficulty level',
  [FORM_FIELD.TURN_AROUND_TIME]: 'Enter time',
  [FORM_FIELD.ESSAY_WORD_LIMIT_MIN]: 'Enter essay word limit min',
  [FORM_FIELD.ESSAY_WORD_LIMIT_MAX]: 'Enter essay word limit max',
  [FORM_FIELD.TOTAL_ROUNDS]: 'Select total rounds',
  [FORM_FIELD.DESCRIPTION]: 'Enter description',
  [FORM_FIELD.INSTRUCTIONS]: 'Enter instructions',
  [FORM_FIELD.RUBRIC]: 'Select rubric name',
  [FORM_FIELD.STUDENT_FILES]: 'Upload student files',
  [FORM_FIELD.COACH_FILES]: 'Upload coach files',
  [FORM_FIELD.ORDER]: 'Enter order',
  [FORM_FIELD.DOCUMENT_TAGS]: 'Select document tags',
  // essay specific fields
  [FORM_FIELD.ESSAY_TYPE]: 'Select essay type',
  [FORM_FIELD.ESSAY_JOURNAL_TIME]: 'Select journal time',
  [FORM_FIELD.ESSAY_WRITING_PROMPT_TIME]: 'Select writing prompt time',
  CLASS_TOPIC_CLASS_FIRST: 'Select class first'
} as const

export const ALLOWED_IMAGE_TYPES = {
  JPEG: 'image/jpeg',
  PNG: 'image/png',
  WEBP: 'image/webp'
} as const

export const ALLOWED_DOCUMENT_TYPES = {
  PDF: 'application/pdf',
  DOC: 'application/msword',
  DOCX: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
} as const

export const DESCRIPTION_MAX_CHAR = 100

export const FILE_CONSTRAINTS = {
  MAX_IMAGE_SIZE: 5 * 1024 * 1024, // 5MB
  MAX_DOCUMENT_SIZE: 24 * 1024 * 1024, // 5MB
  ALLOWED_IMAGE_TYPES: Object.values(ALLOWED_IMAGE_TYPES),
  ALLOWED_DOCUMENT_TYPES: Object.values(ALLOWED_DOCUMENT_TYPES)
} as const

export const ROUND_OPTIONS = [
  { id: 'round-1', value: '1', label: '1' },
  { id: 'round-2', value: '2', label: '2' },
  { id: 'round-3', value: '3', label: '3' },
  { id: 'round-4', value: '4', label: '4' },
  { id: 'round-5', value: '5', label: '5' },
  { id: 'round-6', value: '6', label: '6' },
  { id: 'round-7', value: '7', label: '7' },
  { id: 'round-8', value: '8', label: '8' },
  { id: 'round-9', value: '9', label: '9' },
  { id: 'round-10', value: '10', label: '10' }
]
