import { CalendarDto, CalendarNotificationDto } from '@/services/LetterlyApi'
import { format } from 'date-fns'

export const getEventsForDate = (
  date: Date,
  calendarData: CalendarDto | CalendarDto[] = []
): CalendarNotificationDto[] => {
  if (!calendarData) return []
  const dataArray = Array.isArray(calendarData) ? calendarData : [calendarData]
  const formattedDate = format(date, 'yyyy-MM-dd')
  return dataArray.find((day) => day.date === formattedDate)?.notifications || []
}
