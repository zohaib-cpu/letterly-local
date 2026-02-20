export const FORM_FIELD = {
  LOGO: 'logo',
  HEADER_BANNER: 'header_banner',
  FAVICON: 'favicon'
}

export const FORM_LABEL = {
  [FORM_FIELD.LOGO]: 'Logo',
  [FORM_FIELD.HEADER_BANNER]: 'Header banner',
  [FORM_FIELD.FAVICON]: 'Favicon'
}

export const ERROR_MESSAGES = {
  INVALID_IMAGE_FORMAT: 'Please upload a valid image (JPG, PNG)',
  IMAGE_TOO_LARGE: 'Image size should be less than 5MB',
  IMAGE_REQUIRED: 'Logo is required',
  INVALID_FILE_STRUCTURE: 'Invalid file structure',
  FILES_ARRAY_REQUIRED: 'Files array is required',
  ONLY_ONE_FILE_ALLOWED: 'Only one file is allowed',
  FILE_REQUIRED: 'File is required'
} as const

export const ALLOWED_IMAGE_TYPES = {
  JPEG: 'image/jpeg',
  PNG: 'image/png',
  WEBP: 'image/webp',
  SVG: 'image/svg+xml'
} as const

export const FILE_CONSTRAINTS = {
  MAX_IMAGE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_IMAGE_TYPES: Object.values(ALLOWED_IMAGE_TYPES)
} as const

export type AllowedImageType = (typeof FILE_CONSTRAINTS.ALLOWED_IMAGE_TYPES)[number]
