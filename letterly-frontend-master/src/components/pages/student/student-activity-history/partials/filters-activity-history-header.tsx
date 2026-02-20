import React from 'react'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FILTERS_DEFINITION } from '@/components/pages/student/student-activity-history/consts'
import { useStudentActivityHistoryFilters } from '@/components/pages/student/student-activity-history/hooks/useStudentActivityHistoryFilters'
import { FiltersContextValue } from '@/context/filters/types'

export const FiltersActivityHistoryHeader: React.FC<FiltersContextValue> = (props) => {
  const filtersData = useStudentActivityHistoryFilters()

  return (
    <FiltersHeader filtersDefinition={FILTERS_DEFINITION} filtersData={filtersData} {...props} />
  )
}
