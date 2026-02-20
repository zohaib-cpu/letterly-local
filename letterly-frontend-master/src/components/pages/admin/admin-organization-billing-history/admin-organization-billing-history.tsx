'use client'

import React from 'react'
import { TableBillingHistory } from './partials/table-billing-history'
import { FiltersBillingHeader } from '@/components/pages/admin/admin-organization-billing-history/partials/filters-billing-header'
import { useFiltersContext } from '@/context/filters/filters-provider'

export const AdminOrganizationBillingHistory = () => {
  const filterProps = useFiltersContext({
    defaultTake: 50
  })

  return (
    <section className="space-y-2">
      <FiltersBillingHeader {...filterProps} />
      <TableBillingHistory {...filterProps} />
    </section>
  )
}
