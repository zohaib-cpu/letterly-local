import { useMemo } from 'react'
import {
  differenceInDays,
  eachDayOfInterval,
  endOfDay,
  addDays,
  isSameDay,
  min,
  startOfDay
} from 'date-fns'
import { DateMark } from '../types'
import { parseDateOrNull, getEndDate, isDateToday, filterFutureDates } from '../utils/utils'

interface UseDateMatrixProps {
  startDate: Date | string | undefined | null
  endDate: Date | string | undefined | null
}

interface UseDateMatrixResult {
  marks: Record<number, DateMark>
  totalSlides: number
  isMultiDayView: boolean
}

export const useDateMatrix = ({ startDate, endDate }: UseDateMatrixProps): UseDateMatrixResult => {
  const today = endOfDay(new Date())

  const periodStart = useMemo(() => parseDateOrNull(startDate), [startDate])
  const periodEnd = useMemo(() => getEndDate(endDate, today), [endDate, today])

  const isMultiDayView = useMemo(() => {
    if (!periodStart || !periodEnd) return true
    return differenceInDays(periodEnd, periodStart) > 8
  }, [periodStart, periodEnd])

  const { marks, totalSlides } = useMemo(() => {
    if (!periodStart || !periodEnd) return { marks: {}, totalSlides: 0 }

    if (isMultiDayView) {
      const totalDays = differenceInDays(periodEnd, periodStart) + 1
      const maxDivisions = 8
      const daysPerDivision = Math.max(1, Math.ceil(totalDays / maxDivisions))

      const intervals: Date[] = []
      let currentDate = startOfDay(periodStart)

      while (currentDate <= periodEnd) {
        intervals.push(currentDate)
        currentDate = addDays(currentDate, daysPerDivision)
      }

      const filteredIntervals = filterFutureDates(
        intervals.map((intervalStart) => {
          const intervalEnd = min([addDays(intervalStart, daysPerDivision - 1), periodEnd])

          return {
            date: intervalStart,
            rangeEndDate: intervalEnd,
            isActive:
              isSameDay(today, intervalStart) || (today > intervalStart && today <= intervalEnd)
          }
        })
      )

      const intervalMarks = filteredIntervals.reduce<Record<number, DateMark>>(
        (acc, mark, index) => {
          acc[index] = {
            ...mark,
            rangeEndDate: mark.isActive ? today : mark.rangeEndDate
          }
          return acc
        },
        {}
      )

      return {
        marks: intervalMarks,
        totalSlides: Object.keys(intervalMarks).length
      }
    } else {
      const days = eachDayOfInterval({ start: periodStart, end: periodEnd })

      const filteredDays = filterFutureDates(
        days.map((day) => ({
          date: day,
          rangeEndDate: day,
          isActive: isDateToday(day)
        }))
      )

      const dayMarks = filteredDays.reduce<Record<number, DateMark>>((acc, mark, index) => {
        acc[index] = mark
        return acc
      }, {})

      return {
        marks: dayMarks,
        totalSlides: Object.keys(dayMarks).length
      }
    }
  }, [periodStart, periodEnd, isMultiDayView, today])

  return { marks, totalSlides, isMultiDayView }
}
