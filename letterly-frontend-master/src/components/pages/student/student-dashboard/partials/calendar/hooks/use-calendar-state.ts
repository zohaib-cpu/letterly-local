import { addDays, format, startOfDay, subDays } from 'date-fns'
import { useState } from 'react'

export const useCalendarState = () => {
  const [startDate, setStartDate] = useState(startOfDay(new Date()))
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  const navigateWeeks = (direction: 'prev' | 'next') => {
    setStartDate((prev) => (direction === 'prev' ? subDays(prev, 14) : addDays(prev, 14)))
  }

  const dateRangeString = `${format(startDate, 'MM/dd/yyyy')} - ${format(addDays(startDate, 13), 'MM/dd/yyyy')}`

  return {
    startDate,
    selectedDate,
    setSelectedDate,
    navigateWeeks,
    dateRangeString
  }
}
