import { CalendarNotificationDto } from '@/services/LetterlyApi'
import React from 'react'

interface CalendarEventContentProps {
  event: CalendarNotificationDto
}

export const CalendarEventContent: React.FC<CalendarEventContentProps> = ({ event }) => {
  const { assignmentName, className, topicName, notification } = event

  return (
    <div className="min-w-0 flex-1">
      {assignmentName && <h3 className="text-sm font-medium truncate">{assignmentName}</h3>}
      <div className="mt-1 text-xs text-gray-500">
        {className && topicName ? (
          <React.Fragment>
            <span className="after:content-['·'] after:mx-1">{className}</span>
            <span>{topicName}</span>
          </React.Fragment>
        ) : (
          <React.Fragment>
            {className && <span>{className}</span>}
            {topicName && <span>{topicName}</span>}
          </React.Fragment>
        )}
        {!className && !topicName && <span>{notification}</span>}
      </div>
    </div>
  )
}
