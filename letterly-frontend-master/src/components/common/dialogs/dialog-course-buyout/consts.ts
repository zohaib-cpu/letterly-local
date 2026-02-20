export const FORM_FIELD = {
  COURSES: 'courses',
  TOTAL_COST: 'total_cost',
  STRIPE_LINK: 'stripe_link',
  PROMO_CODE: 'promo_code'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.PROMO_CODE]: 'Promo code'
}

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.PROMO_CODE]: 'Enter promo code'
}

export const COURSES_TAKE = 50
