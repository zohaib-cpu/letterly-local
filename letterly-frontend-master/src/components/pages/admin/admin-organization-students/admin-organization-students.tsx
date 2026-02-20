'use client'

import React from 'react'
import { TableStudents } from './partials/table-students'
import { FiltersStudentsHeader } from '@/components/pages/admin/admin-organization-students/partials/filters-students-header'
import { useFiltersContext } from '@/context/filters/filters-provider'

export const AdminOrganizationStudents = () => {
  const filterProps = useFiltersContext()

  return (
    <section className="space-y-2">
      <FiltersStudentsHeader {...filterProps} />
      <TableStudents {...filterProps} />
    </section>
  )
}
