import { useState, useEffect } from 'react'
import { INSIGHTS_PERIOD_OPTIONS, InsightsPeriodType } from '../consts'
import { useInsightsContext } from '../context/context/insights-context'
import { getThisWeekRange } from '../utils/utils'
import { DateRange as InsightsDateRange } from '../types'
import {
  format,
  isAfter,
  startOfTomorrow,
  startOfWeek,
  endOfWeek,
  addWeeks,
  subWeeks,
  parseISO,
  isWithinInterval,
  startOfDay,
  endOfDay
} from 'date-fns'
import { DateRange, SelectRangeEventHandler } from 'react-day-picker'
import { getDetectedTimezone } from '@/utils/format-timezone-date'
import { toZonedTime } from 'date-fns-tz'

const getWeekRange = (date: Date): InsightsDateRange => {
  const timezone = getDetectedTimezone()
  const weekStart = startOfWeek(date, { weekStartsOn: 1 })
  const weekEnd = endOfWeek(date, { weekStartsOn: 1 })

  const today = new Date()
  const adjustedEnd = isWithinInterval(today, {
    start: weekStart,
    end: weekEnd
  })
    ? today
    : weekEnd

  const zonedStart = toZonedTime(startOfDay(weekStart), timezone)
  const zonedEnd = toZonedTime(endOfDay(adjustedEnd), timezone)

  return {
    startDate: format(zonedStart, "yyyy-MM-dd'T'HH:mm:ss.SSSXXX"),
    endDate: format(zonedEnd, "yyyy-MM-dd'T'HH:mm:ss.SSSXXX")
  }
}

export const useInsightsPeriodSelection = () => {
  const { updateInsightsDataPeriod, insightsDataPeriod } = useInsightsContext()
  const [selectedPeriod, setSelectedPeriod] = useState<InsightsPeriodType | null>(null)
  const [calendarDate, setCalendarDate] = useState<DateRange | undefined>()
  const [currentWeekDate, setCurrentWeekDate] = useState<Date>(() => {
    const thisWeekRange = getThisWeekRange()
    const startDate = thisWeekRange.startDate ? parseISO(thisWeekRange.startDate) : new Date()
    return startOfWeek(startDate, { weekStartsOn: 1 })
  })

  // Initialize with current week
  useEffect(() => {
    const weekRange = getWeekRange(currentWeekDate)
    updateInsightsDataPeriod(weekRange)
  }, [])

  const handlePreviousWeek = () => {
    const previousWeek = subWeeks(currentWeekDate, 1)
    setCurrentWeekDate(previousWeek)
    const weekRange = getWeekRange(previousWeek)
    updateInsightsDataPeriod(weekRange)
    // Reset to week navigation mode when navigating weeks
    setSelectedPeriod(null)
  }

  const handleNextWeek = () => {
    const nextWeek = addWeeks(currentWeekDate, 1)
    const today = new Date()
    const nextWeekStart = startOfWeek(nextWeek, { weekStartsOn: 1 })
    const nextWeekEnd = endOfWeek(nextWeek, { weekStartsOn: 1 })

    // Allow navigating if:
    // 1. The next week contains today (current week), OR
    // 2. The next week's start is in the past or today
    const isCurrentWeek = isWithinInterval(today, {
      start: nextWeekStart,
      end: nextWeekEnd
    })
    const isPastWeek = nextWeekStart <= today

    if (!isCurrentWeek && !isPastWeek) {
      return
    }

    setCurrentWeekDate(nextWeek)
    const weekRange = getWeekRange(nextWeek)
    updateInsightsDataPeriod(weekRange)
    // Reset to week navigation mode when navigating weeks
    setSelectedPeriod(null)
  }

  const handlePeriodChange = (value: InsightsPeriodType) => {
    if (value === INSIGHTS_PERIOD_OPTIONS.CUSTOM_PERIOD) {
      setSelectedPeriod(INSIGHTS_PERIOD_OPTIONS.CUSTOM_PERIOD)
      // Initialize calendar date if not set
      if (!calendarDate && insightsDataPeriod.startDate && insightsDataPeriod.endDate) {
        const startDate =
          typeof insightsDataPeriod.startDate === 'string'
            ? parseISO(insightsDataPeriod.startDate)
            : insightsDataPeriod.startDate
        const endDate =
          typeof insightsDataPeriod.endDate === 'string'
            ? parseISO(insightsDataPeriod.endDate)
            : insightsDataPeriod.endDate
        setCalendarDate({
          from: startDate,
          to: endDate
        })
      }
    } else {
      setSelectedPeriod(value)
    }
  }

  const handleCalendarSelect: SelectRangeEventHandler = (range) => {
    if (!range?.from) return

    const tomorrow = startOfTomorrow()

    if (isAfter(range.from, tomorrow)) return

    const adjustedTo = range.to && isAfter(range.to, tomorrow) ? new Date() : range.to

    const adjustedRange = {
      from: range.from,
      to: adjustedTo
    }

    setCalendarDate(adjustedRange)

    const startDate = format(adjustedRange.from, 'yyyy-MM-dd')
    const endDate = adjustedRange.to ? format(adjustedRange.to, 'yyyy-MM-dd') : startDate

    updateInsightsDataPeriod({ startDate, endDate })
    setSelectedPeriod(INSIGHTS_PERIOD_OPTIONS.CUSTOM_PERIOD)
  }

  const getWeekDisplayText = (): string => {
    const weekStart = startOfWeek(currentWeekDate, { weekStartsOn: 1 })
    return format(weekStart, "'Week of' MMM d, yyyy")
  }

  const canGoToPreviousWeek = true // Always allow going back
  const canGoToNextWeek = () => {
    const nextWeek = addWeeks(currentWeekDate, 1)
    const today = new Date()
    const nextWeekStart = startOfWeek(nextWeek, { weekStartsOn: 1 })
    const nextWeekEnd = endOfWeek(nextWeek, { weekStartsOn: 1 })

    // Allow navigating if:
    // 1. The next week contains today (current week), OR
    // 2. The next week's start is in the past or today
    const isCurrentWeek = isWithinInterval(today, {
      start: nextWeekStart,
      end: nextWeekEnd
    })
    const isPastWeek = nextWeekStart <= today

    return isCurrentWeek || isPastWeek
  }

  return {
    selectedPeriod,
    handlePeriodChange,
    calendarDate,
    handleCalendarSelect,
    disabledDays: { after: new Date() },
    currentWeekDate,
    handlePreviousWeek,
    handleNextWeek,
    getWeekDisplayText,
    canGoToPreviousWeek,
    canGoToNextWeek: canGoToNextWeek(),
    setSelectedPeriod
  }
}
