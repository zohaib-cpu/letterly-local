export const FORM_FIELD = {
  FIRST_NAME: 'first_name',
  MIDDLE_NAME: 'middle_name',
  LAST_NAME: 'last_name',
  DATE_OF_BIRTH: 'date_of_birth',
  EMAIL: 'email',
  PASSWORD: 'password',
  OLD_PASSWORD: 'old_password',
  CONFIRM_PASSWORD: 'confirm_new_password'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.FIRST_NAME]: 'First name',
  [FORM_FIELD.LAST_NAME]: 'Last name',
  [FORM_FIELD.MIDDLE_NAME]: 'Middle name',
  [FORM_FIELD.DATE_OF_BIRTH]: 'Date of birth',
  [FORM_FIELD.EMAIL]: 'Email',
  [FORM_FIELD.PASSWORD]: 'Password',
  [FORM_FIELD.OLD_PASSWORD]: 'Old password',
  [FORM_FIELD.CONFIRM_PASSWORD]: 'Confirm password'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.FIRST_NAME]: 'Enter first name',
  [FORM_FIELD.LAST_NAME]: 'Enter last name',
  [FORM_FIELD.DATE_OF_BIRTH]: 'Enter date of birth',
  [FORM_FIELD.EMAIL]: 'Enter email address',
  [FORM_FIELD.PASSWORD]: 'Your password',
  [FORM_FIELD.OLD_PASSWORD]: 'Your old password',
  [FORM_FIELD.CONFIRM_PASSWORD]: 'Confirm new password'
} as const

export const ERROR_MESSAGES = {
  INVALID_DATE: 'Please enter a valid date',
  FUTURE_DATE: 'Date of birth cannot be in the future'
} as const
