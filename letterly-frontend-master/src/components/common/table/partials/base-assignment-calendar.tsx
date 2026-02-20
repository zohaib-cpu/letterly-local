import React from 'react'
import { Calendar } from '@/components/ui/calendar'
import { Skeleton } from '@/components/ui/skeleton'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/utils/cn'
import { format } from 'date-fns'
import { AssignmentsByDateDto } from '@/services/LetterlyApi'

interface DayContentProps {
  date: Date
}

interface BaseAssignmentCalendarProps {
  data?: AssignmentsByDateDto[]
  onMonthChange: (date: Date) => void
  isLoading?: boolean
  currentMonth: Date
  numberOfMonths?: number
}

const LoadingDayContent = ({ date }: DayContentProps): JSX.Element => (
  <div className="relative w-full h-full flex flex-col items-center justify-center">
    <Skeleton className="w-10 h-10 rounded-full">
      <div className="opacity-0">{date.getDate()}</div>
    </Skeleton>
  </div>
)

export const BaseAssignmentCalendar = ({
  data = [],
  onMonthChange,
  isLoading = false,
  currentMonth,
  numberOfMonths = 1
}: BaseAssignmentCalendarProps): JSX.Element => {
  const hasAssignment = React.useCallback(
    (date: Date) => {
      const dateKey = format(date, 'yyyy-MM-dd')
      return data.some(
        (day) => day.date === dateKey && day.assignments && day.assignments.length > 0
      )
    },
    [data]
  )

  const renderDay = ({ date }: DayContentProps): JSX.Element => {
    const dateKey = format(date, 'yyyy-MM-dd')
    const dayData = data.find((day) => day.date === dateKey)
    const assignments = dayData?.assignments ?? []
    const hasAssignments = assignments.length > 0

    return hasAssignments ? (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="relative w-full h-full flex flex-col items-center justify-center group">
              <div className="relative flex flex-col items-center justify-center w-10 h-10 rounded-full border-2 border-secondary transition-colors duration-200 hover:border-secondary/80">
                <div className="mb-1">{date.getDate()}</div>
                <div className="flex gap-0.5 absolute bottom-1.5">
                  {assignments.slice(0, 3).map((_, i) => (
                    <div
                      key={i}
                      className="w-1 h-1 rounded-full bg-secondary transition-colors duration-200 group-hover:bg-secondary/80"
                    />
                  ))}
                </div>
              </div>
            </div>
          </TooltipTrigger>
          <TooltipContent
            side="bottom"
            align="start"
            className="bg-white p-3 rounded-lg shadow-lg border-0 w-64"
            sideOffset={5}
          >
            <div className="space-y-3">
              <div className="text-xs text-gray-400 text-left">Due {format(date, 'd MMM')}</div>
              <ul className="space-y-2">
                {assignments.map((assignment) => {
                  const key = assignment.assignmentStatus?.user
                    ? `${assignment.id}-${assignment.assignmentStatus.user.id}`
                    : assignment.id

                  return (
                    <li key={key} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2" />
                      <div className="text-sm text-left">
                        <div className="text-gray-900">{assignment.assignmentName}</div>
                        {assignment.assignmentStatus?.user && (
                          <div className="text-gray-500 text-xs mt-0.5">
                            {assignment.assignmentStatus.user.fullUserName}
                          </div>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    ) : (
      <div className="w-full h-full flex items-center justify-center">{date.getDate()}</div>
    )
  }

  return (
    <div className="relative bg-white p-6 rounded-lg border mb-5">
      <Calendar
        mode="single"
        variant="responsive"
        month={currentMonth}
        onMonthChange={onMonthChange}
        components={{
          DayContent: isLoading ? LoadingDayContent : renderDay
        }}
        modifiers={{
          hasAssignment
        }}
        modifiersStyles={{
          hasAssignment: {
            fontWeight: '500'
          }
        }}
        numberOfMonths={numberOfMonths}
        className={cn(isLoading && 'select-none pointer-events-none')}
        selected={undefined}
      />
    </div>
  )
}
