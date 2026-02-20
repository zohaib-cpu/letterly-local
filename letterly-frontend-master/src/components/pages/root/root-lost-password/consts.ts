export const FORM_FIELD = {
  USER_EMAIL: 'email'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.USER_EMAIL]: 'Email'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.USER_EMAIL]: 'Enter your email'
} as const
