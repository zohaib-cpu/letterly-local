export const FORM_FIELD = {
  NAME: 'name',
  ORDER: 'order'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.NAME]: 'Name',
  [FORM_FIELD.ORDER]: 'Order'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.NAME]: 'Enter name',
  [FORM_FIELD.ORDER]: 'Enter order'
} as const
