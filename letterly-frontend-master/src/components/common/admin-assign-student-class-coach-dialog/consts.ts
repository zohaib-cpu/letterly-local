export const FORM_FIELD = {
  COACH: 'coach',
  CLASS: 'class'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.COACH]: 'Coach',
  [FORM_FIELD.CLASS]: 'Class'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.COACH]: 'Select a coach',
  [FORM_FIELD.CLASS]: 'Select a class'
} as const
