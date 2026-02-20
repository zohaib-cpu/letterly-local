export const FORM_FIELD = {
  FIRST_NAME: 'first_name',
  LAST_NAME: 'last_name',
  DATE_OF_BIRTH: 'date_of_birth',
  EMAIL: 'email',
  HOUSE_HOLD: 'house_hold',
  RELATIONSHIP: 'relationship'
} as const

export const ERROR_MESSAGES = {
  PHONE_NUMBER_INVALID: 'Phone number must be in a valid format, e.g., +12345678901',
  DATE_OF_BIRTH_INVALID: 'Invalid date format',
  DATE_OF_BIRTH_FUTURE: 'Date of birth cannot be in the future'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.FIRST_NAME]: 'First name',
  [FORM_FIELD.LAST_NAME]: 'Last name',
  [FORM_FIELD.DATE_OF_BIRTH]: 'Date of birth',
  [FORM_FIELD.EMAIL]: 'Email',
  [FORM_FIELD.HOUSE_HOLD]: 'House hold',
  [FORM_FIELD.RELATIONSHIP]: 'Relationship'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.FIRST_NAME]: 'Your name',
  [FORM_FIELD.LAST_NAME]: 'Your last name',
  [FORM_FIELD.DATE_OF_BIRTH]: 'Your date of birth',
  [FORM_FIELD.EMAIL]: 'Your email',
  [FORM_FIELD.HOUSE_HOLD]: 'Your house hold',
  [FORM_FIELD.RELATIONSHIP]: 'Select your relationship'
} as const
