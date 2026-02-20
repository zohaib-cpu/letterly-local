export const FORM_FIELD = {
  RUBRIC_NAME_ID: 'rubric_name_id',
  RUBRIC_TYPE: 'rubric_type',
  CODE: 'code',
  ORDER: 'order',
  TOTAL_GRADE: 'total_grade',
  MAX_GRADE: 'max_grade',
  ID: 'id'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.RUBRIC_NAME_ID]: 'Rubric',
  [FORM_FIELD.RUBRIC_TYPE]: 'Rubric type name',
  [FORM_FIELD.CODE]: 'Rubric code',
  [FORM_FIELD.ORDER]: 'Rubric order',
  [FORM_FIELD.TOTAL_GRADE]: 'Rubric total grade',
  [FORM_FIELD.MAX_GRADE]: 'Rubric max grade'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.RUBRIC_NAME_ID]: 'Select rubric name',
  [FORM_FIELD.RUBRIC_TYPE]: 'Enter rubric type name',
  [FORM_FIELD.CODE]: 'Enter rubric code',
  [FORM_FIELD.ORDER]: 'Enter rubric order',
  [FORM_FIELD.TOTAL_GRADE]: 'Enter total grade',
  [FORM_FIELD.MAX_GRADE]: 'Enter max grade'
} as const
