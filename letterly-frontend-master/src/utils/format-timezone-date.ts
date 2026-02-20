import { format, toZonedTime } from 'date-fns-tz'

export const getDetectedTimezone = (): string => Intl.DateTimeFormat().resolvedOptions().timeZone

export const formatDateWithTimezone = (
  date: Date,
  timeConfig: {
    hours: number
    minutes: number
    seconds: number
    milliseconds: number
  } | null = null
): string => {
  const timezone = getDetectedTimezone()
  const zonedDate = toZonedTime(date, timezone)
  const resultDate = new Date(zonedDate)

  if (timeConfig) {
    const { hours, minutes, seconds, milliseconds } = timeConfig
    resultDate.setHours(hours, minutes, seconds, milliseconds)
  }

  return format(resultDate, "yyyy-MM-dd'T'HH:mm:ss.SSSXXX", { timeZone: timezone })
}

export const formatTimezoneDate = (date: Date, isEndDate: boolean = false): string => {
  if (isEndDate) {
    return formatEndOfDay(date)
  } else {
    return formatStartOfDay(date)
  }
}

export const formatStartOfDay = (date: Date): string =>
  formatDateWithTimezone(date, { hours: 0, minutes: 0, seconds: 0, milliseconds: 0 })

export const formatEndOfDay = (date: Date): string =>
  formatDateWithTimezone(date, { hours: 23, minutes: 59, seconds: 59, milliseconds: 999 })

export const formatPureTimezoneDate = (date: Date): string => formatDateWithTimezone(date)
