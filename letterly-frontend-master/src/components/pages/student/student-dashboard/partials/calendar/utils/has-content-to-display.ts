import { CalendarNotificationDto } from '@/services/LetterlyApi'

export const hasContentToDisplay = (event: CalendarNotificationDto): boolean => {
  return Boolean(event.assignmentName || event.className || event.topicName || event.notification)
}
