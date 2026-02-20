'use client'

import { TableOrganizations } from './partials/table-organizations'

import React from 'react'
import { FiltersOrganizationsHeader } from '@/components/pages/letterly-administrator/letterly-administrator-organizations/partials/filters-organizations-header'
import { useFiltersContext } from '@/context/filters/filters-provider'

export const LetterlyAdministratorOrganizations = () => {
  const filterProps = useFiltersContext()

  return (
    <section className="space-y-2">
      <FiltersOrganizationsHeader {...filterProps} />
      <TableOrganizations {...filterProps} />
    </section>
  )
}
