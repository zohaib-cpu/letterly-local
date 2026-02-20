export const FORM_FIELD = {
  BIO: 'bioDescription'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.BIO]: 'Bio'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.BIO]: 'Enter student bio'
} as const

export const BIO_MAX_CHARS = 1500
