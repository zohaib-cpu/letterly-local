import { BaseAssignmentCalendar } from '@/components/common/table/partials/base-assignment-calendar'
import { ViewError } from '@/components/common/view-error/view-error'
import { useOrganization } from '@/hooks/useOrganization'
import { useStudentGlobalAssignmentsGroupDaily } from '@/services/query/useStudentGlobalAssignmentsGroupDaily'
import { format, startOfMonth, endOfMonth, addMonths } from 'date-fns'
import React from 'react'

interface AssignmentCalendarProps {
  numberOfMonths?: number
}

export const AssignmentCalendar: React.FC<AssignmentCalendarProps> = ({ numberOfMonths = 1 }) => {
  const { organization } = useOrganization()
  const [currentMonth, setCurrentMonth] = React.useState(new Date())

  const dateRange = React.useMemo(() => {
    const start = startOfMonth(currentMonth)
    const end = endOfMonth(addMonths(currentMonth, numberOfMonths - 1))

    return {
      dueDateFrom: format(start, 'yyyy-MM-dd'),
      dueDateTo: format(end, 'yyyy-MM-dd')
    }
  }, [currentMonth, numberOfMonths])

  const { data, isPending, isError, error } = useStudentGlobalAssignmentsGroupDaily([
    organization,
    dateRange
  ])

  const handleMonthChange = (month: Date) => {
    setCurrentMonth(month)
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <BaseAssignmentCalendar
      data={data?.rawData}
      onMonthChange={handleMonthChange}
      isLoading={isPending}
      currentMonth={currentMonth}
      numberOfMonths={numberOfMonths}
    />
  )
}
