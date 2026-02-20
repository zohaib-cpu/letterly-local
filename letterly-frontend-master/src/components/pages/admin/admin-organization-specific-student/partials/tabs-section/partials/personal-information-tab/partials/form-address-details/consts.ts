export const FORM_FIELD = {
  STREET: 'street',
  STATE_PROVINCE: 'state_province',
  CITY: 'city',
  COUNTRY: 'country',
  POSTAL_CODE: 'postal_code',
  SAME_AS_BILLING_ADDRESS: 'same_as_billing_address'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.COUNTRY]: 'Country',
  [FORM_FIELD.CITY]: 'City',
  [FORM_FIELD.STATE_PROVINCE]: 'State',
  [FORM_FIELD.STREET]: 'Street',
  [FORM_FIELD.POSTAL_CODE]: 'Postal code'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.COUNTRY]: 'Select your country',
  [FORM_FIELD.CITY]: 'Select your city',
  [FORM_FIELD.STATE_PROVINCE]: 'Select your state',
  [FORM_FIELD.STREET]: 'Enter your street address',
  [FORM_FIELD.POSTAL_CODE]: 'Enter your postal code'
} as const
