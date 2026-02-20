import { TableRubricTypes } from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubric-types/partials/table-rubrics-type'
import { useFiltersContext } from '@/context/filters/filters-provider'
import { FiltersRubricTypes } from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubric-types/partials/filters-rubric-types'

export const TabRubricTypes = () => {
  const filterProps = useFiltersContext()

  return (
    <section className="space-y-2">
      <FiltersRubricTypes {...filterProps} />
      <TableRubricTypes {...filterProps} />
    </section>
  )
}
