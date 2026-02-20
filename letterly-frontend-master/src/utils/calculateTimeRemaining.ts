import { intervalToDuration, parseISO, isAfter } from 'date-fns'

interface TimeRemaining {
  isOverdue: boolean
  raw: {
    days: number
    hours: number
    minutes: number
  }
}

export const formatPart = (value: number, unit: string): string | null => {
  if (value === 0) return null
  return `${value} ${unit}${value === 1 ? '' : 's'}`
}

export const calculateTimeRemaining = (dueDate: string | Date): TimeRemaining => {
  const dueDateObj = typeof dueDate === 'string' ? parseISO(dueDate) : dueDate
  const now = new Date()

  if (isAfter(now, dueDateObj)) {
    const duration = intervalToDuration({
      start: dueDateObj,
      end: now
    })

    const { days = 0, hours = 0, minutes = 0 } = duration

    return {
      isOverdue: true,
      raw: {
        days: -days,
        hours: -hours,
        minutes: -minutes
      }
    }
  }

  const duration = intervalToDuration({
    start: now,
    end: dueDateObj
  })

  const { days = 0, hours = 0, minutes = 0 } = duration

  return {
    isOverdue: false,
    raw: {
      days,
      hours,
      minutes
    }
  }
}
