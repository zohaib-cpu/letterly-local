'use client'

import { TableActivityHistory } from './partials/table-activity-history'
import { FiltersActivityHistoryHeader } from '@/components/pages/student/student-activity-history/partials/filters-activity-history-header'
import { useFiltersContext } from '@/context/filters/filters-provider'

export const StudentActivityHistory = () => {
  const filterProps = useFiltersContext()

  return (
    <>
      <FiltersActivityHistoryHeader {...filterProps} />
      <TableActivityHistory {...filterProps} />
    </>
  )
}
