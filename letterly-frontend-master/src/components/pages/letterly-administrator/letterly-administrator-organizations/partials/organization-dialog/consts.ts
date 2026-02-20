export const FORM_FIELD = {
  NAME: 'name',
  SHORT_NAME: 'short_name',
  MEETING_PORTAL: 'is_meeting_portal',
  LOGO: 'logo',
  ORGANIZATION_CATEGORIES: 'organization_categories',
  POINT_OF_CONTACT: 'point_contact',
  POINT_OF_CONTACT_EMAIL: 'point_contact_email',
  NOTES: 'notes',
  ACTIVE: 'is_active',
  ORGANIZATION_CLONE_ID: 'organization_clone_id',
  TEMPLATE: 'is_template',
  RUBRIC_NAMES: 'rubric_names',
  VIDEO_MAX_FILE_SIZE: 'video_max_file_size',
  DOCUMENT_MAX_FILE_SIZE: 'document_max_file_size',
  FRONTEND_URL: 'frontend_url'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.NAME]: 'Name of Organization',
  [FORM_FIELD.SHORT_NAME]: 'Short Name',
  [FORM_FIELD.MEETING_PORTAL]: 'Meeting Portal',
  [FORM_FIELD.LOGO]: 'Logo',
  [FORM_FIELD.ORGANIZATION_CATEGORIES]: 'Category',
  [FORM_FIELD.POINT_OF_CONTACT]: 'Point of Contact',
  [FORM_FIELD.POINT_OF_CONTACT_EMAIL]: 'Point of Contact Email Address',
  [FORM_FIELD.NOTES]: 'Notes',
  [FORM_FIELD.ACTIVE]: 'Active',
  [FORM_FIELD.ORGANIZATION_CLONE_ID]: 'Clone Organization',
  [FORM_FIELD.TEMPLATE]: 'Template',
  [FORM_FIELD.RUBRIC_NAMES]: 'Rubric Name',
  [FORM_FIELD.DOCUMENT_MAX_FILE_SIZE]: 'Document Max File Size (in MB)',
  [FORM_FIELD.VIDEO_MAX_FILE_SIZE]: 'Video Max File Size (in MB)',
  [FORM_FIELD.FRONTEND_URL]: 'Frontend URL'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.NAME]: 'Enter name',
  [FORM_FIELD.SHORT_NAME]: 'Enter short name',
  [FORM_FIELD.ORGANIZATION_CATEGORIES]: 'Select Category',
  [FORM_FIELD.POINT_OF_CONTACT]: 'Enter point of contact',
  [FORM_FIELD.POINT_OF_CONTACT_EMAIL]: 'Enter point of contact email address',
  [FORM_FIELD.NOTES]: 'Enter notes',
  [FORM_FIELD.ORGANIZATION_CLONE_ID]: 'Select Organization',
  [FORM_FIELD.RUBRIC_NAMES]: 'Select Rubric name',
  [FORM_FIELD.VIDEO_MAX_FILE_SIZE]: 'Enter maximum file size in MB',
  [FORM_FIELD.DOCUMENT_MAX_FILE_SIZE]: 'Enter maximum file size in MB',
  [FORM_FIELD.FRONTEND_URL]: 'Enter Frontend URL'
} as const

export const ERROR_MESSAGES = {
  INVALID_IMAGE_FORMAT: 'Please upload a valid image (JPG, PNG, WEBP, SVG)',
  IMAGE_TOO_LARGE: 'Image size should be less than 5MB',
  IMAGE_REQUIRED: 'Logo is required',
  INVALID_FILE_STRUCTURE: 'Invalid file structure',
  FILES_ARRAY_REQUIRED: 'Files array is required',
  NOT_ALPHANUMERIC: 'This field can only contain lowercase letters and numbers',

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
