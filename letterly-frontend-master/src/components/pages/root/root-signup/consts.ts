export const FORM_FIELD = {
  FIRST_NAME: 'first_name',
  MIDDLE_NAME: 'middle_name',
  LAST_NAME: 'last_name',
  SUFFIX: 'suffix',
  BIRTH_DATE: 'birth_date',
  EMAIL: 'email',
  QUESTIONS: 'questions',
  TERMS_ACCEPTED: 'terms_accepted',
  QUESTION: 'question',
  USERNAME: 'username',
  USER_EMAIL_VERIFIED: 'user_email_verified',
  USER_PHONE_VERIFIED: 'user_phone_verified',
  USER_URL_CONFIRMATION_CODE: 'user_url_confirmation_code',
  USER_URL_HASH_ID: 'user_url_hash_id',
  TIMEZONES: 'timezones'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.FIRST_NAME]: 'First name',
  [FORM_FIELD.MIDDLE_NAME]: 'Middle Name',
  [FORM_FIELD.LAST_NAME]: 'Last name',
  [FORM_FIELD.BIRTH_DATE]: 'Birth date',
  [FORM_FIELD.EMAIL]: 'Email address',
  [FORM_FIELD.SUFFIX]: 'Suffix',
  [FORM_FIELD.TERMS_ACCEPTED]: 'Terms of use',
  [FORM_FIELD.USERNAME]: 'Username',
  [FORM_FIELD.TIMEZONES]: 'Timezone'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.FIRST_NAME]: 'Enter your first name',
  [FORM_FIELD.MIDDLE_NAME]: 'Enter your middle name',
  [FORM_FIELD.LAST_NAME]: 'Enter your last name',
  [FORM_FIELD.BIRTH_DATE]: 'YYYY-MM-DD',
  [FORM_FIELD.QUESTION]: 'Enter your answer',
  [FORM_FIELD.EMAIL]: 'Enter your email address',
  [FORM_FIELD.SUFFIX]: 'Enter your suffix',
  [FORM_FIELD.USERNAME]: 'Enter your username',
  [FORM_FIELD.TIMEZONES]: 'Select timezone'
} as const
