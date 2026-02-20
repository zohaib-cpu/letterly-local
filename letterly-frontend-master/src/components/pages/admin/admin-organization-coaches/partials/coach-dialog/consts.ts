export const FORM_FIELD = {
  FIRST_NAME: 'first_name',
  MIDDLE_NAME: 'middle_name',
  LAST_NAME: 'last_name',
  DATE_OF_BIRTH: 'date_of_birth',
  EMAIL: 'email',
  PHONE: 'phone',
  ADDRESS_1: 'address_1',
  CITY: 'city',
  COUNTRY: 'country',
  STATE_PROVINCE: 'state_province',
  POSTAL_CODE: 'postal_code',
  EDUCATIONAL_BACKGROUND: 'educational_background',
  EDUCATIONAL_SCHOOL: 'educational_school',
  EDUCATIONAL_GRADUATION_YEAR: 'educational_graduation_year'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.FIRST_NAME]: 'First name',
  [FORM_FIELD.MIDDLE_NAME]: 'Middle name',
  [FORM_FIELD.LAST_NAME]: 'Last name',
  [FORM_FIELD.DATE_OF_BIRTH]: 'Date of birth',
  [FORM_FIELD.EMAIL]: 'Email',
  [FORM_FIELD.ADDRESS_1]: 'Address',
  [FORM_FIELD.CITY]: 'City',
  [FORM_FIELD.COUNTRY]: 'Country',
  [FORM_FIELD.STATE_PROVINCE]: 'State',
  [FORM_FIELD.POSTAL_CODE]: 'Postal code',
  [FORM_FIELD.EDUCATIONAL_BACKGROUND]: 'Educational background',
  [FORM_FIELD.EDUCATIONAL_SCHOOL]: 'School name',
  [FORM_FIELD.EDUCATIONAL_GRADUATION_YEAR]: 'Graduation year'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.FIRST_NAME]: 'Enter first name',
  [FORM_FIELD.MIDDLE_NAME]: 'Enter middle name',
  [FORM_FIELD.LAST_NAME]: 'Enter last name',
  [FORM_FIELD.DATE_OF_BIRTH]: 'Select date of birth',
  [FORM_FIELD.EMAIL]: 'Enter email address',
  [FORM_FIELD.ADDRESS_1]: 'Enter address',
  [FORM_FIELD.CITY]: 'Select city',
  [FORM_FIELD.COUNTRY]: 'Select country',
  [FORM_FIELD.STATE_PROVINCE]: 'Select state',
  [FORM_FIELD.POSTAL_CODE]: 'Enter postal code',
  [FORM_FIELD.EDUCATIONAL_SCHOOL]: 'Enter school name',
  [FORM_FIELD.EDUCATIONAL_GRADUATION_YEAR]: 'Enter graduation year',
  STATE_COUNTRY_FIRST: 'Select country first',
  CITY_COUNTRY_FIRST: 'Select country first',
  POSTAL_CODE_STATE_FIRST: 'Select state first'
} as const

export const ERROR_MESSAGES = {
  EMAIL_INVALID: 'Please enter a valid email address',
  PHONE_INVALID: 'Please enter a valid phone number (e.g. +1234567890 or 1234567890)'
} as const

export const ACCORDION_VALUES = {
  CARD_ADDRESS_INFORMATION: 'card-address-information',
  CARD_PERSONAL_INFORMATION: 'coach-personal-information'
}
