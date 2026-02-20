export const FORM_FIELD = {
  PARENT: 'parent',
  RELATIONSHIP: 'relationship'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.PARENT]: 'Parent',
  [FORM_FIELD.RELATIONSHIP]: 'Relationship'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.PARENT]: 'Select a parent',
  [FORM_FIELD.RELATIONSHIP]: 'Select a relationship'
} as const
