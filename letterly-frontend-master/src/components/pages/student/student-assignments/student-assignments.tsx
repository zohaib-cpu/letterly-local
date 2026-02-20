'use client'

import { TableAssignments } from './partials/table-assignments'
import { FilterAssignmentsHeader } from '@/components/pages/student/student-assignments/partials/filter-assignments-header'
import { useFiltersContext } from '@/context/filters/filters-provider'
import { URL_PARAMS } from '@/data/url-params'
import React, { useState } from 'react'

export const StudentAssignments = () => {
  const filterProps = useFiltersContext({
    ignoredParams: [URL_PARAMS.ASSIGNMENT_ID]
  })
  const [isRefreshing, setIsRefreshing] = useState(false)

  return (
    <section className="space-y-2">
      <FilterAssignmentsHeader {...filterProps} setIsRefreshing={setIsRefreshing} />
      <TableAssignments {...filterProps} isRefreshing={isRefreshing} />
    </section>
  )
}
