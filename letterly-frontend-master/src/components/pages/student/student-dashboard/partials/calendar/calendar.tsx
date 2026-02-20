'use client'

import React from 'react'
import { addDays, format } from 'date-fns'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import background from 'public/calendar_background.webp'
import { useStudentCalendar } from '@/services/query/useStudentCalendar'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewError } from '@/components/common/view-error/view-error'
import { useParentChildDetails } from '../../../../../../hooks/useParentChildDetails'
import { CalendarDialog } from './calendar-dialog'
import { CalendarDay } from './calendar-day'
import { ViewLoadingDashboardCalendar } from '@/components/common/view-loading/view-loading-dashboard-calendar'
import { getEventsForDate } from './utils/get-events-for-date'
import { useCalendarState } from './hooks/use-calendar-state'

const Calendar: React.FC = () => {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()
  const { startDate, selectedDate, setSelectedDate, navigateWeeks, dateRangeString } =
    useCalendarState()

  const { data, isPending, isError, error } = useStudentCalendar([
    organization,
    {
      dueDateFrom: format(startDate, 'yyyy-MM-dd'),
      dueDateTo: format(addDays(startDate, 13), 'yyyy-MM-dd')
    },
    { headers: parentHeaders }
  ])

  if (isError) return <ViewError error={error} />

  const days = Array.from({ length: 14 }, (_, i) => addDays(startDate, i))
  const selectedEvents = selectedDate ? getEventsForDate(selectedDate, data?.rawData) : []

  return (
    <div className="mt-6 relative p-3">
      <div className="absolute inset-0 overflow-hidden rounded-2xl z-[-1]">
        <Image
          src={background}
          layout="fill"
          objectFit="cover"
          alt="calendar background"
          className="opacity-60"
        />
      </div>

      <div className="relative z-10">
        <div className="flex flex-col gap-2 md:gap-4 mb-4">
          <div className="flex justify-between items-center">
            <h2 className="text-base font-bold">Calendar</h2>
            <div className="flex items-center gap-2">
              <span className="hidden sm:block text-sm font-medium">{dateRangeString}</span>
              <Button
                variant="nav"
                size="icon"
                className="justify-center"
                onClick={() => navigateWeeks('prev')}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="nav"
                size="icon"
                className="justify-center"
                onClick={() => navigateWeeks('next')}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="sm:hidden text-sm font-medium text-left mb-2">{dateRangeString}</div>
        </div>

        <div className="grid gap-2 grid-cols-2 sm:grid-cols-4 min-[1400px]:grid-cols-7">
          {isPending ? (
            <ViewLoadingDashboardCalendar count={14} />
          ) : (
            <>
              {days.map((date, index) => (
                <CalendarDay
                  key={index}
                  date={date}
                  events={getEventsForDate(date, data?.rawData)}
                  onClick={() => setSelectedDate(date)}
                />
              ))}
            </>
          )}
        </div>
      </div>

      <CalendarDialog
        selectedDate={selectedDate}
        events={selectedEvents}
        onClose={() => setSelectedDate(null)}
      />
    </div>
  )
}

export default Calendar
