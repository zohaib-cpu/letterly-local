export const FORM_FIELD = {
  NAME: 'name',
  ORDER: 'order',
  CLASSIFICATION: 'classification'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.NAME]: 'Name',
  [FORM_FIELD.ORDER]: 'Order',
  [FORM_FIELD.CLASSIFICATION]: 'Classification'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.NAME]: 'Enter name',
  [FORM_FIELD.ORDER]: 'Enter order',
  [FORM_FIELD.CLASSIFICATION]: 'Select Classification'
} as const
