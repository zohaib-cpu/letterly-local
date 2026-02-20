'use client'

import { TableStudents } from './partials/table-students'
import { FiltersStudentsHeader } from '@/components/pages/coach/coach-students/partials/filters-students-header'
import { useFiltersContext } from '@/context/filters/filters-provider'

export const CoachStudents = () => {
  const filterProps = useFiltersContext()

  return (
    <section className="space-y-2">
      <FiltersStudentsHeader {...filterProps} />
      <TableStudents {...filterProps} />
    </section>
  )
}
