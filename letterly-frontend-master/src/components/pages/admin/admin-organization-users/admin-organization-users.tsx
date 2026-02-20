'use client'

import React from 'react'
import { TableUsers } from '@/components/pages/admin/admin-organization-users/partials/table-users'
import { FiltersUsersHeader } from '@/components/pages/admin/admin-organization-users/partials/filters-users-header'
import { useFiltersContext } from '@/context/filters/filters-provider'

export const AdminOrganizationUsers = () => {
  const filterProps = useFiltersContext()

  return (
    <section className="space-y-2">
      <FiltersUsersHeader {...filterProps} />
      <TableUsers {...filterProps} />
    </section>
  )
}
