export const FORM_FIELD = {
  FIRST_NAME: 'first_name',
  MIDDLE_NAME: 'middle_name',
  LAST_NAME: 'last_name',
  DATE_OF_BIRTH: 'date_of_birth',
  EMAIL: 'email',
  ORGANIZATION: 'organization',
  USER_TYPE: 'user_type'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.FIRST_NAME]: 'First name',
  [FORM_FIELD.MIDDLE_NAME]: 'Middle name',
  [FORM_FIELD.LAST_NAME]: 'Last name',
  [FORM_FIELD.EMAIL]: 'Email',
  [FORM_FIELD.USER_TYPE]: 'User Type',
  [FORM_FIELD.ORGANIZATION]: 'Organization',
  [FORM_FIELD.DATE_OF_BIRTH]: 'Birth date'
}

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.FIRST_NAME]: 'Enter first name',
  [FORM_FIELD.MIDDLE_NAME]: 'Enter middle name',
  [FORM_FIELD.LAST_NAME]: 'Enter last name',
  [FORM_FIELD.EMAIL]: 'Enter email',
  [FORM_FIELD.USER_TYPE]: 'Select user type',
  [FORM_FIELD.ORGANIZATION]: 'Select organization'
}
