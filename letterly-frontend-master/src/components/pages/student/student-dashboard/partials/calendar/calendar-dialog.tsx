import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useOrganization } from '@/hooks/useOrganization'
import { CalendarNotificationDto } from '@/services/LetterlyApi'
import { format } from 'date-fns'
import { CalendarEventWrapper } from './calendar-event-wrapper'
import { CalendarEventContent } from './calendar-event-content'
import { CalendarBadge } from './calendar-badge'
import { hasContentToDisplay } from './utils/has-content-to-display'

interface CalendarDialogProps {
  selectedDate: Date | null
  events: CalendarNotificationDto[]
  onClose: () => void
}

export const CalendarDialog: React.FC<CalendarDialogProps> = ({
  selectedDate,
  events,
  onClose
}) => {
  const { organization } = useOrganization()

  return (
    <Dialog open={selectedDate !== null} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="text-lg font-medium">
            {selectedDate && format(selectedDate, 'MMMM d, yyyy')}
          </DialogTitle>
        </DialogHeader>
        <div className="mt-4 space-y-3 overflow-y-auto">
          {events.length > 0 ? (
            events.map((event, index) => (
              <CalendarEventWrapper key={index} event={event} organization={organization}>
                <div className="flex items-start justify-between gap-2">
                  {hasContentToDisplay(event) && <CalendarEventContent event={event} />}
                  <CalendarBadge {...event} />
                </div>
              </CalendarEventWrapper>
            ))
          ) : (
            <p className="text-sm text-gray-500">No events for this day.</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
