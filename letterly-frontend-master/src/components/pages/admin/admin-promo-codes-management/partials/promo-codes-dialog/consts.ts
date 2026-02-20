export const FORM_FIELD = {
  ACTIVE: 'active',
  DISCOUNT_PERCENTAGE: 'discountPercentage',
  DISCOUNT_VALUE: 'discountValue',
  PROMO_CODE: 'promoCode',
  COURSE: 'course',
  VALID_END_DATE: 'validEndDate',
  VALID_START_DATE: 'validStartDate'
} as const

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.DISCOUNT_PERCENTAGE]: 'Enter discount percentage',
  [FORM_FIELD.DISCOUNT_VALUE]: 'Enter discount value',
  [FORM_FIELD.PROMO_CODE]: 'Enter promo code',
  [FORM_FIELD.COURSE]: 'Select course',
  [FORM_FIELD.VALID_END_DATE]: 'Select end date',
  [FORM_FIELD.VALID_START_DATE]: 'Select start date'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.ACTIVE]: 'Active',
  [FORM_FIELD.DISCOUNT_PERCENTAGE]: 'Discount percentage',
  [FORM_FIELD.DISCOUNT_VALUE]: 'Discount value',
  [FORM_FIELD.PROMO_CODE]: 'Promo code',
  [FORM_FIELD.COURSE]: 'Course',
  [FORM_FIELD.VALID_END_DATE]: 'Valid until',
  [FORM_FIELD.VALID_START_DATE]: 'Valid from'
} as const
