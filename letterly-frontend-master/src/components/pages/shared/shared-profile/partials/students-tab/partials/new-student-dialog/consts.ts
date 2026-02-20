export const FORM_FIELD = {
  FIRST_NAME: 'firstName',
  MIDDLE_NAME: 'middleName',
  LAST_NAME: 'lastName',
  SUFFIX: 'suffix',
  BIRTH_DATE: 'dateOfBirth',
  EMAIL: 'email',
  RELATIONSHIP: 'relationship',
  BIO_DESCRIPTION: 'bioDescription',
  BIO_PICTURE: 'bioPicture'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.FIRST_NAME]: 'First name',
  [FORM_FIELD.MIDDLE_NAME]: 'Middle name',
  [FORM_FIELD.LAST_NAME]: 'Last name',
  [FORM_FIELD.SUFFIX]: 'Suffix',
  [FORM_FIELD.BIRTH_DATE]: 'Date of birth',
  [FORM_FIELD.EMAIL]: 'Email',
  [FORM_FIELD.RELATIONSHIP]: 'Relationship',
  [FORM_FIELD.BIO_DESCRIPTION]: 'Bio description',
  [FORM_FIELD.BIO_PICTURE]: 'Bio picture'
} as const

export const BIO_DESCRIPTION_MAX_CHAR = 1500
