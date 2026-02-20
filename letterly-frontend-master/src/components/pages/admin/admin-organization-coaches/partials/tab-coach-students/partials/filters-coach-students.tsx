import React from 'react'
import { useCoachStudentsContext } from './coach-students-provider'
import { CoachSelector } from './coach-selector'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FiltersContextValue } from '@/context/filters/types'

export const FiltersCoachStudents: React.FC<FiltersContextValue> = (props) => {
  const { selectedCoach, initialCoachId } = useCoachStudentsContext()

  const queryId = Number(initialCoachId)
    ? Number(initialCoachId)
    : selectedCoach?.value
      ? selectedCoach.value
      : undefined

  return (
    <FiltersHeader
      filtersDefinition={[]}
      filtersData={{}}
      isFiltersVisible={false}
      isSearchVisible={!!queryId}
      headerComponent={<CoachSelector />}
      {...props}
    />
  )
}
