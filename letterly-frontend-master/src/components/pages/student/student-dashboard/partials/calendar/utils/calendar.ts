import { CalendarNotificationDto } from '@/services/LetterlyApi'
import { Routes } from '@/data/routes'
import { URL_PARAMS } from '@/data/url-params'

export type RouteableEventType = 'assignment'

export const getEventType = (event: CalendarNotificationDto): RouteableEventType | null => {
  if (event.assignmentId && event.assignmentName) {
    return 'assignment'
  }
  return null
}

export const generateNotifcationsUrlParam = (
  event: CalendarNotificationDto,
  type: RouteableEventType
): string => {
  const params = new URLSearchParams()

  switch (type) {
    case 'assignment':
      params.set(URL_PARAMS.ASSIGNMENT_ID, event.assignmentId?.toString() || '')
      params.set(URL_PARAMS.SEARCH, event.assignmentName || '')
      break
  }

  return params.toString()
}

export const getRoutePath = (type: RouteableEventType, organization: string): string => {
  switch (type) {
    case 'assignment':
      return `/${organization}${Routes.STUDENT_ASSIGNMENTS}`
  }
}
