import React from 'react'
import { TableRubricNames } from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubrics/partials/table-rubric-names'
import { FiltersRubrics } from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubrics/partials/filters-rubrics'
import { useFiltersContext } from '@/context/filters/filters-provider'

export const TabRubrics = () => {
  const filterProps = useFiltersContext()

  return (
    <>
      <FiltersRubrics {...filterProps} />
      <TableRubricNames {...filterProps} />
    </>
  )
}
