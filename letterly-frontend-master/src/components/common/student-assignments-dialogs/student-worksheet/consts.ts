export const FORM_FIELD = {
  STUDENT_WORKSHEET: 'worksheet'
} as const

export const FILE_TYPES = {
  PDF: 'application/pdf',
  DOC: 'application/msword',
  DOCX: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
} as const

export const ALLOWED_FILE_TYPES = [FILE_TYPES.PDF, FILE_TYPES.DOC, FILE_TYPES.DOCX] as const

export type AllowedFileType = (typeof ALLOWED_FILE_TYPES)[number]

export const FILE_CONSTRAINTS = {
  MAX_SIZE: 20 * 1024 * 1024, // 20MB
  ALLOWED_TYPES: ALLOWED_FILE_TYPES
} as const

export const ERROR_MESSAGES = {
  FILE_REQUIRED: 'Must be a File object',
  FILE_TOO_LARGE: 'File is too large',
  FILE_TYPE_INVALID: 'Invalid file type',
  FILES_ARRAY_REQUIRED: 'Files array is required',
  FILES_TO_REMOVE_REQUIRED: 'FilesToRemove array is required',
  AT_LEAST_ONE_FILE: 'At least one file is required'
} as const
