'use client'

import { TableAssignments } from './partials/table-assignments'
import React, { useState } from 'react'
import { FiltersAssignmentHeader } from './partials/filters-assignment-header'
import { useFiltersContext } from '@/context/filters/filters-provider'
import { URL_PARAMS } from '@/data/url-params'

export const AdminCoachAssignmentView: React.FC = () => {
  const filterProps = useFiltersContext({
    ignoredParams: [URL_PARAMS.STUDENT_ID, URL_PARAMS.ASSIGNMENT_ID]
  })
  const [isRefreshing, setIsRefreshing] = useState(false)

  return (
    <section>
      <FiltersAssignmentHeader {...filterProps} setIsRefreshing={setIsRefreshing} />
      <TableAssignments {...filterProps} isRefreshing={isRefreshing} />
    </section>
  )
}
