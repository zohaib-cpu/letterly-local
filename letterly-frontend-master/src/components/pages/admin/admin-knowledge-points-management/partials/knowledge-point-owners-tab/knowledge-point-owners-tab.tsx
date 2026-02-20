'use client'

import { FiltersOwnerHeader } from './filters-owner-header'
import { TableKnowledgePointOwners } from './table-knowledge-point-owners'
import { useFiltersContext } from '@/context/filters/filters-provider'

export const KnowledgePointOwnersTab = () => {
  const filterProps = useFiltersContext()

  return (
    <section className="space-y-2">
      <FiltersOwnerHeader {...filterProps} />
      <TableKnowledgePointOwners {...filterProps} />
    </section>
  )
}
