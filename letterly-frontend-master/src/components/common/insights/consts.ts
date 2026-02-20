export const INSIGHTS_PERIOD_OPTIONS = {
  THIS_WEEK: 'this_week',
  LAST_THIRTY_DAYS: 'last_thirty_days',
  CUSTOM_PERIOD: 'custom_period '
} as const

export const CALENDAR_SETTINGS = {
  NUMBER_OF_MONTHS: 2,
  WEEK_STARTS_ON: 1
} as const

export const VISIBLE_SLIDES = {
  DEFAULT: 7,
  TABLET: 3
}

export type InsightsPeriodType =
  (typeof INSIGHTS_PERIOD_OPTIONS)[keyof typeof INSIGHTS_PERIOD_OPTIONS]
