'use client'

import React, { useState } from 'react'
import { TableAssignments } from './partials/table-assignments'
import { FiltersAssignmentsHeader } from '@/components/pages/admin/admin-organization-assignments/partials/filters-assignments-header'
import { useFiltersContext } from '@/context/filters/filters-provider'
import { URL_PARAMS } from '@/data/url-params'

export const AdminOrganizationAssignments = () => {
  const filterProps = useFiltersContext({
    ignoredParams: [URL_PARAMS.ASSIGNMENT_ID]
  })
  const [isRefreshing, setIsRefreshing] = useState(false)

  return (
    <section className="space-y-2">
      <FiltersAssignmentsHeader {...filterProps} setIsRefreshing={setIsRefreshing} />
      <TableAssignments {...filterProps} isRefreshing={isRefreshing} />
    </section>
  )
}
