'use client'

import { useFiltersContext } from '@/context/filters/filters-provider'
import { FiltersKnowledgePointsHeader } from '@/components/pages/admin/admin-knowledge-points-management/partials/knowledge-points-tab/filters-knowledge-points-header'
import { TableKnowledgePoints } from '@/components/pages/admin/admin-knowledge-points-management/partials/knowledge-points-tab/table-knowledge-points'

export const KnowledgePointsTab = () => {
  const filterProps = useFiltersContext()

  return (
    <section className="space-y-2">
      <FiltersKnowledgePointsHeader {...filterProps} />
      <TableKnowledgePoints {...filterProps} />
    </section>
  )
}
