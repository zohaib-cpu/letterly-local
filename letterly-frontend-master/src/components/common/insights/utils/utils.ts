import {
  endOfWeek,
  startOfWeek,
  subDays,
  startOfYear,
  differenceInWeeks,
  getWeek,
  parseISO,
  min,
  isEqual,
  startOfDay,
  endOfDay,
  isFuture,
  isValid,
  isWithinInterval
} from 'date-fns'
import { format, toZonedTime } from 'date-fns-tz'
import { DateRange } from '../types'
import { getDetectedTimezone } from '@/utils/format-timezone-date'

export const parseDateOrNull = (date: Date | string | undefined | null): Date | null => {
  if (!date) return null
  const timezone = getDetectedTimezone()
  const parsedDate = date instanceof Date ? date : parseISO(date)
  if (!parsedDate || !isValid(parsedDate)) return null
  return toZonedTime(startOfDay(parsedDate), timezone)
}

export const getEndDate = (endDate: Date | string | undefined | null, today: Date): Date => {
  const timezone = getDetectedTimezone()
  if (!endDate) return toZonedTime(endOfDay(today), timezone)
  const parsedEnd = endDate instanceof Date ? endDate : parseISO(endDate)
  return toZonedTime(endOfDay(min([parsedEnd, today])), timezone)
}

export const isDateToday = (date: Date): boolean => {
  const timezone = getDetectedTimezone()
  const zonedDate = toZonedTime(date, timezone)
  const zonedToday = toZonedTime(new Date(), timezone)
  return isEqual(startOfDay(zonedDate), startOfDay(zonedToday))
}

export const filterFutureDates = <T extends { date: Date }>(items: T[]): T[] => {
  const timezone = getDetectedTimezone()
  return items.filter((item) => {
    const zonedDate = toZonedTime(item.date, timezone)
    return !isFuture(startOfDay(zonedDate))
  })
}

export const getLast30DaysRange = (): DateRange => {
  const timezone = getDetectedTimezone()
  const end = new Date()
  const start = subDays(end, 29)

  const zonedEnd = toZonedTime(endOfDay(end), timezone)
  const zonedStart = toZonedTime(startOfDay(start), timezone)

  return {
    startDate: format(zonedStart, "yyyy-MM-dd'T'HH:mm:ss.SSSXXX", { timeZone: timezone }),
    endDate: format(zonedEnd, "yyyy-MM-dd'T'HH:mm:ss.SSSXXX", { timeZone: timezone })
  }
}

export const getThisWeekRange = (): DateRange => {
  const timezone = getDetectedTimezone()
  const today = new Date()

  const weekStart = startOfWeek(today, { weekStartsOn: 1 })
  const weekEnd = endOfWeek(today, { weekStartsOn: 1 })

  const adjustedEnd = isWithinInterval(today, {
    start: weekStart,
    end: weekEnd
  })
    ? today
    : weekEnd

  const zonedStart = toZonedTime(startOfDay(weekStart), timezone)
  const zonedEnd = toZonedTime(endOfDay(adjustedEnd), timezone)

  return {
    startDate: format(zonedStart, "yyyy-MM-dd'T'HH:mm:ss.SSSXXX", { timeZone: timezone }),
    endDate: format(zonedEnd, "yyyy-MM-dd'T'HH:mm:ss.SSSXXX", { timeZone: timezone })
  }
}

export const getCurrentWeek = (): number => {
  const timezone = getDetectedTimezone()
  const today = toZonedTime(new Date(), timezone)
  const startOfThisWeek = startOfWeek(today)
  const startOfThisYear = startOfYear(today)
  const weekDiff = differenceInWeeks(startOfThisWeek, startOfThisYear)
  const calculatedWeek = weekDiff + 1

  const weekFromGetWeek = getWeek(today)
  const safeWeek = Math.max(calculatedWeek, weekFromGetWeek, 1)

  return Math.min(safeWeek, 53)
}

export const getValidDate = (date: string | Date | undefined): Date => {
  if (!date) throw new Error('Date is not defined')
  const timezone = getDetectedTimezone()

  const parsedDate = date instanceof Date ? date : parseISO(date)
  if (!isValid(parsedDate)) throw new Error('Invalid date')

  const zonedDate = toZonedTime(parsedDate, timezone)
  return zonedDate
}
