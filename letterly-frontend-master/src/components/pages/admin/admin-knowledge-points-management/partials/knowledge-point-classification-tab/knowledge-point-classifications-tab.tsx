'use client'

import { FiltersClassificationHeader } from './filters-classification-header'
import { TableKnowledgePointClassifications } from './table-knowledge-point-classifications'
import { useFiltersContext } from '@/context/filters/filters-provider'

export const KnowledgePointClassificationsTab = () => {
  const filterProps = useFiltersContext()

  return (
    <section className="space-y-2">
      <FiltersClassificationHeader {...filterProps} />
      <TableKnowledgePointClassifications {...filterProps} />
    </section>
  )
}
