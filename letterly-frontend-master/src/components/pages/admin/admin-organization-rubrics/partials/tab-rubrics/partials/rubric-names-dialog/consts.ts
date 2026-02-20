export const FORM_FIELD = {
  RUBRIC_NAME: 'rubric_name',
  ORDER: 'order',
  ID: 'id'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.RUBRIC_NAME]: 'Rubric name',
  [FORM_FIELD.ORDER]: 'Rubric order'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.RUBRIC_NAME]: 'Enter rubric name',
  [FORM_FIELD.ORDER]: 'Enter rubric order'
} as const
