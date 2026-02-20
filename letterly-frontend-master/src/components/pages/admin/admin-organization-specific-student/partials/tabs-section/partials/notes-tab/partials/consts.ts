export const FORM_FIELD = {
  TITLE: 'title',
  CONTENT: 'content'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.TITLE]: 'Enter note title',
  [FORM_FIELD.CONTENT]: 'Enter note content'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.TITLE]: 'Title',
  [FORM_FIELD.CONTENT]: 'Content'
} as const
