import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { useStudentClassFilters } from '@/components/pages/student/student-class/hooks/useStudentClassFilters'
import { FILTER_DEFINITION } from '@/components/pages/student/student-class/consts'
import React from 'react'
import { AssignmentCalendar } from '@/components/pages/student/student-class/partials/assignment-calendar'
import { FiltersContextValue } from '@/context/filters/types'
import { useQueryClient } from '@tanstack/react-query'
import { QUERY_KEY } from '@/data/tanstack-key'

interface FiltersClassHeadersProps extends FiltersContextValue {
  classTopicId: number
  classId: number
  setIsRefreshing?: (isRefreshing: boolean) => void
}

export const FiltersClassHeader: React.FC<FiltersClassHeadersProps> = (props) => {
  const { classId, classTopicId, setIsRefreshing, ...filterProps } = props
  const filterData = useStudentClassFilters()
  const queryClient = useQueryClient()
  const [isRefreshing, setLocalRefreshing] = React.useState(false)

  const handleRefresh = async () => {
    if (isRefreshing) return
    setLocalRefreshing(true)
    setIsRefreshing?.(true)
    try {
      await queryClient.invalidateQueries({
        queryKey: [QUERY_KEY.STUDENT_ASSIGNMENTS]
      })
    } finally {
      setLocalRefreshing(false)
      setIsRefreshing?.(false)
    }
  }

  return (
    <FiltersHeader
      filtersDefinition={FILTER_DEFINITION}
      filtersData={filterData}
      header="Assignments"
      calendarComponent={
        <AssignmentCalendar classId={classId} classTopicId={classTopicId} numberOfMonths={2} />
      }
      onRefresh={handleRefresh}
      isRefreshing={isRefreshing}
      {...filterProps}
    />
  )
}
