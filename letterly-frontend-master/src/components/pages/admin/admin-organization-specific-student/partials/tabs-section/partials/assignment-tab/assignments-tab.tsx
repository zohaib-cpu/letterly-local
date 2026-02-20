import React from 'react'
import { TableAssignments } from './table-assignments'
import { FiltersAssignmentsHeader } from './filters-assignments-header'
import { useFiltersContext } from '@/context/filters/filters-provider'
import { URL_PARAMS } from '@/data/url-params'

export const AssignmentsTab: React.FC = () => {
  const filterProps = useFiltersContext({
    ignoredParams: [URL_PARAMS.STUDENT_ID, URL_PARAMS.ASSIGNMENT_ID]
  })

  return (
    <section className="space-y-4">
      <FiltersAssignmentsHeader {...filterProps} />
      <TableAssignments {...filterProps} />
    </section>
  )
}
