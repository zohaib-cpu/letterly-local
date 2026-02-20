export const FORM_FIELD = {
  ACTIVE: 'active',
  SUBSCRIPTION: 'subscription',
  PURCHASABLE: 'purchasable',
  CLASS_IDS: 'class_ids',
  COURSE_NAME: 'course_name',
  PROGRAM: 'program',
  ORDER: 'order',
  LANGUAGE: 'language',
  COST_USD: 'cost_usd',
  SUBSCRIPTION_FROM: 'subscription_from',
  SUBSCRIPTION_TO: 'subscription_to'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.COURSE_NAME]: 'Enter course name',
  [FORM_FIELD.ORDER]: 'Enter order',
  [FORM_FIELD.COST_USD]: 'Enter cost usd',
  [FORM_FIELD.LANGUAGE]: 'Select language',
  [FORM_FIELD.CLASS_IDS]: 'Select classes',
  [FORM_FIELD.PROGRAM]: 'Select program',
  [FORM_FIELD.SUBSCRIPTION_FROM]: 'Select subscription from',
  [FORM_FIELD.SUBSCRIPTION_TO]: 'Select subscription to'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.SUBSCRIPTION]: 'Subscription',
  [FORM_FIELD.PURCHASABLE]: 'Purchasable',
  [FORM_FIELD.ACTIVE]: 'Active',
  [FORM_FIELD.COST_USD]: 'Cost USD',
  [FORM_FIELD.ORDER]: 'Order',
  [FORM_FIELD.COURSE_NAME]: 'Course',
  [FORM_FIELD.LANGUAGE]: 'Language',
  [FORM_FIELD.CLASS_IDS]: 'Classes',
  [FORM_FIELD.PROGRAM]: 'Program',
  [FORM_FIELD.SUBSCRIPTION_FROM]: 'Subscription from',
  [FORM_FIELD.SUBSCRIPTION_TO]: 'Subscription to'
} as const
