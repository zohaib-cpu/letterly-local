import { setHours, setMinutes, startOfDay } from 'date-fns'

interface SplitDateTimeResult {
  date: Date
  time: string
}

export const getCurrentTime = (): string => {
  const now = new Date()
  return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
}

export const combineDateTime = (
  date: string | Date | undefined,
  time: string | undefined
): string => {
  const now = new Date()
  const dateObj = date ? (date instanceof Date ? date : new Date(date)) : now
  const timeStr = time || getCurrentTime()

  const [hours, minutes] = timeStr.split(':')

  return setMinutes(setHours(dateObj, parseInt(hours)), parseInt(minutes)).toISOString()
}

export const splitDateTime = (isoString: string): SplitDateTimeResult => {
  const dateObj = new Date(isoString)

  return {
    date: startOfDay(dateObj),
    time: `${dateObj.getHours().toString().padStart(2, '0')}:${dateObj.getMinutes().toString().padStart(2, '0')}`
  }
}
