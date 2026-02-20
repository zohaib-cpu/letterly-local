export const FORM_FIELD = {
  SUBSCRIPTION: 'subscription',
  PROGRAM_NAME: 'program_name',
  ORDER: 'order',
  LANGUAGE: 'language',
  COST_USD: 'cost_usd',
  SUBSCRIPTION_FROM: 'subscription_from',
  SUBSCRIPTION_TO: 'subscription_to'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.PROGRAM_NAME]: 'Enter program name',
  [FORM_FIELD.ORDER]: 'Enter order',
  [FORM_FIELD.COST_USD]: 'Enter cost usd',
  [FORM_FIELD.LANGUAGE]: 'Select language',
  [FORM_FIELD.SUBSCRIPTION_FROM]: 'Select subscription from',
  [FORM_FIELD.SUBSCRIPTION_TO]: 'Select subscription to'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.SUBSCRIPTION]: 'Subscription',
  [FORM_FIELD.COST_USD]: 'Cost USD',
  [FORM_FIELD.ORDER]: 'Order',
  [FORM_FIELD.PROGRAM_NAME]: 'Program',
  [FORM_FIELD.LANGUAGE]: 'Language',
  [FORM_FIELD.SUBSCRIPTION_FROM]: 'Subscription from',
  [FORM_FIELD.SUBSCRIPTION_TO]: 'Subscription to'
} as const
