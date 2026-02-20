export const FORM_FIELD = {
  PUBLICATION_TAGS: 'publicationTags',
  ASSIGNMENT_TAGS: 'assignmentTags'
} as const

export const ERROR_MESSAGES = {
  INVALID_IMAGE_FORMAT: 'Invalid image format. Supported formats: JPG, PNG',
  IMAGE_TOO_LARGE: 'Image size cannot exceed 5MB',
  FILES_ARRAY_REQUIRED: 'Files array is required',
  FILES_TO_REMOVE_REQUIRED: 'FilesToRemove array is required',
  FIELD_REQUIRED: 'This field is required',
  INVALID_FIELD_TYPE: 'Invalid value for field type',
  INVALID_FILE_STRUCTURE: 'Must be either a string or valid file object structure'
} as const

export const ALLOWED_IMAGE_TYPES = {
  JPEG: 'image/jpeg',
  PNG: 'image/png'
} as const

export const FILE_CONSTRAINTS = {
  MAX_IMAGE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_IMAGE_TYPES: Object.values(ALLOWED_IMAGE_TYPES)
} as const
