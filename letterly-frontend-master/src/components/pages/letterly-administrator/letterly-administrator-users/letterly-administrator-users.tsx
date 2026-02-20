'use client'

import { useFiltersContext } from '@/context/filters/filters-provider'
import { FiltersUsersHeader } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/filters-users-header'
import { TableUsers } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/table-users'

export const LetterlyAdministratorUsers = () => {
  const filterProps = useFiltersContext()
  return (
    <section className="space-y-2">
      <FiltersUsersHeader {...filterProps} />
      <TableUsers {...filterProps} />
    </section>
  )
}
