export const FORM_FIELD = {
  USER_EMAIL: 'user_email',
  USER_PASSWORD: 'user_password',
  USER_ACCESS_CODE: 'user_code'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.USER_EMAIL]: 'Email',
  [FORM_FIELD.USER_PASSWORD]: 'Password',
  [FORM_FIELD.USER_ACCESS_CODE]: 'Access code'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.USER_EMAIL]: 'Enter your email',
  [FORM_FIELD.USER_PASSWORD]: 'Enter your password',
  [FORM_FIELD.USER_ACCESS_CODE]: 'Enter your access code'
} as const
