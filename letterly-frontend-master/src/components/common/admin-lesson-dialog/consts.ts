export const DESCRIPTION_MAX_CHAR = 100

export const FORM_FIELD = {
  LESSON_CLASS: 'class',
  LESSON_COACH: 'lessonCoach',
  LESSON_NAME: 'lessonName',
  LESSON_PICTURE: 'lessonPicture',
  LESSON_STUDENT_FILES: 'lessonStudentFiles',
  LESSON_COACH_FILES: 'lessonCoachFiles',
  PUBLICATION_TYPE: 'publicationType',
  LESSON_DESCRIPTION: 'lessonDescription',
  RUBRIC: 'rubric',
  ORDER: 'order',
  LESSON_STATUS: {
    ACTIVE: 'active',
    CLOSED: 'closed',
    ARCHIVED: 'archived'
  } as const
} as const

export const FORM_LABEL = {
  [FORM_FIELD.LESSON_CLASS]: 'Class',
  [FORM_FIELD.LESSON_COACH]: 'Coach',
  [FORM_FIELD.LESSON_NAME]: 'Lesson name',
  [FORM_FIELD.LESSON_PICTURE]: 'Lesson picture',
  [FORM_FIELD.LESSON_STUDENT_FILES]: 'Student files',
  [FORM_FIELD.LESSON_COACH_FILES]: 'Coach files',
  [FORM_FIELD.PUBLICATION_TYPE]: 'Publication type',
  [FORM_FIELD.LESSON_DESCRIPTION]: 'Description',
  [FORM_FIELD.LESSON_STATUS.ACTIVE]: 'Active',
  [FORM_FIELD.LESSON_STATUS.CLOSED]: 'Closed',
  [FORM_FIELD.LESSON_STATUS.ARCHIVED]: 'Archived',
  [FORM_FIELD.RUBRIC]: 'Rubric Name',
  LESSON_STATUS_GROUP: 'Lesson status:',
  [FORM_FIELD.ORDER]: 'Order'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.LESSON_CLASS]: 'Select class',
  [FORM_FIELD.LESSON_COACH]: 'Select coach',
  [FORM_FIELD.LESSON_NAME]: 'Enter lesson name',
  [FORM_FIELD.LESSON_PICTURE]: 'Upload lesson picture',
  [FORM_FIELD.LESSON_STUDENT_FILES]: 'Upload student files',
  [FORM_FIELD.LESSON_COACH_FILES]: 'Upload coach files',
  [FORM_FIELD.PUBLICATION_TYPE]: 'Select publication type',
  [FORM_FIELD.LESSON_DESCRIPTION]: 'Enter description',
  [FORM_FIELD.RUBRIC]: 'Select rubric name',
  [FORM_FIELD.ORDER]: 'Enter order'
} as const

export const LESSON_STATUS_CONFIG = Object.entries(FORM_FIELD.LESSON_STATUS).map(
  ([key, value]) => ({
    name: value,
    label: key.charAt(0) + key.slice(1).toLowerCase(),
    switchName: value
  })
)

export const ALLOWED_IMAGE_TYPES = {
  JPEG: 'image/jpeg',
  PNG: 'image/png'
} as const

export const ALLOWED_DOCUMENT_TYPES = {
  PDF: 'application/pdf',
  DOC: 'application/msword',
  DOCX: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
} as const

export const FILE_CONSTRAINTS = {
  MAX_IMAGE_SIZE: 5 * 1024 * 1024, // 5MB
  MAX_DOCUMENT_SIZE: 24 * 1024 * 1024, // 5MB
  ALLOWED_IMAGE_TYPES: Object.values(ALLOWED_IMAGE_TYPES),
  ALLOWED_DOCUMENT_TYPES: Object.values(ALLOWED_DOCUMENT_TYPES)
} as const
