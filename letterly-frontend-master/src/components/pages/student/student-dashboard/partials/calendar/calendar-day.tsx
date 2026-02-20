import { CalendarNotificationDto } from '@/services/LetterlyApi'
import { format, isSameDay } from 'date-fns'
import { CalendarBadge } from './calendar-badge'

export const CalendarDay: React.FC<{
  date: Date
  events: CalendarNotificationDto[]
  onClick: () => void
}> = ({ date, events, onClick }) => {
  const isToday = isSameDay(date, new Date())

  return (
    <div
      onClick={onClick}
      className={`p-2 bg-white border rounded-lg lg:min-h-32 overflow-hidden cursor-pointer
		  ${isToday ? ' border-primary' : ''}
		  hover:border-primary transition-colors duration-200`}
    >
      <div className={`text-sm font-semibold mb-1 ${isToday ? 'text-primary' : ''}`}>
        {format(date, 'EEE')}
      </div>
      <div className="text-xs text-gray-500 mb-2">{format(date, 'M/d/yyyy')}</div>
      {events.length > 0 ? (
        <>
          <CalendarBadge {...events[0]} />
          <div className="text-xs mt-1 truncate">{events[0].notification}</div>
          {events.length > 1 && (
            <div className="text-xs text-gray-500 mt-1">+{events.length - 1} more</div>
          )}
        </>
      ) : (
        <div className="text-xs text-gray-400">No events</div>
      )}
    </div>
  )
}
