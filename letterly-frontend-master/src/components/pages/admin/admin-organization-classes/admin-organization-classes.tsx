'use client'

import React from 'react'

import { FiltersClassesHeader } from '@/components/pages/admin/admin-organization-classes/partials/filters-classes-header'
import { Classes } from '@/components/pages/admin/admin-organization-classes/partials/classes'
import { useFiltersContext } from '@/context/filters/filters-provider'

export const AdminOrganizationClasses: React.FC = () => {
  const filterProps = useFiltersContext()

  return (
    <section className="space-y-6">
      <FiltersClassesHeader {...filterProps} />
      <Classes {...filterProps} />
    </section>
  )
}
