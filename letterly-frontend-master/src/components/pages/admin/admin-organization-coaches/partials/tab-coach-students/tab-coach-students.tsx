import { CoachStudentsProvider } from './partials/coach-students-provider'
import { FiltersCoachStudents } from './partials/filters-coach-students'
import { TableCoachStudents } from './partials/table-coach-students'
import { useFiltersContext } from '@/context/filters/filters-provider'

export const TabCoachStudents = () => {
  const filterProps = useFiltersContext()

  return (
    <CoachStudentsProvider>
      <div className="space-y-4">
        <FiltersCoachStudents {...filterProps} />
        <TableCoachStudents {...filterProps} />
      </div>
    </CoachStudentsProvider>
  )
}
