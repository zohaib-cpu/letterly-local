export const FORM_FIELD = {
  AVATAR: 'avatar'
} as const

export const FILE_CONSTRAINTS = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_IMAGE_TYPES: ['image/png'] as const
} as const

export const ERROR_MESSAGES = {
  INVALID_IMAGE_FORMAT: 'Please upload a valid image (JPG, PNG, or GIF)',
  IMAGE_TOO_LARGE: 'Image size should be less than 5MB',
  IMAGE_REQUIRED: 'Profile picture is required',
  INVALID_FILE_STRUCTURE: 'Invalid file structure',
  FILES_ARRAY_REQUIRED: 'Files array is required'
} as const
