import { CalendarNotificationDto } from '@/services/LetterlyApi'
import Link from 'next/link'
import { generateNotifcationsUrlParam, getEventType, getRoutePath } from './utils/calendar'

interface CalendarEventWrapperProps {
  children: React.ReactNode
  event: CalendarNotificationDto
  organization: string
}

export const CalendarEventWrapper: React.FC<CalendarEventWrapperProps> = ({
  children,
  event,
  organization
}) => {
  const eventType = getEventType(event)

  if (!eventType) {
    return (
      <div className="p-3 rounded-md border border-gray-100 hover:bg-gray-50 transition-colors">
        {children}
      </div>
    )
  }

  const params = generateNotifcationsUrlParam(event, eventType)
  const path = getRoutePath(eventType, organization)
  const fullPath = params ? `${path}?${params}` : path

  return (
    <Link
      href={fullPath}
      className="block p-3 rounded-md border border-gray-100 hover:bg-gray-50 transition-colors"
    >
      {children}
    </Link>
  )
}
