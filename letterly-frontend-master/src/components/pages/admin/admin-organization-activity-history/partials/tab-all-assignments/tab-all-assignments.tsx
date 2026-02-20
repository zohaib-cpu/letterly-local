import { useFiltersContext } from '@/context/filters/filters-provider'
import { FiltersAssignmentHeader } from '@/components/pages/admin/admin-coach-assignment-view/partials/filters-assignment-header'
import { TableAssignments } from '@/components/pages/admin/admin-coach-assignment-view/partials/table-assignments'
import { URL_PARAMS } from '@/data/url-params'

export const TabAllAssignments = () => {
  const filterProps = useFiltersContext({
    ignoredParams: [URL_PARAMS.STUDENT_ID, URL_PARAMS.ASSIGNMENT_ID]
  })

  return (
    <>
      <FiltersAssignmentHeader {...filterProps} />
      <TableAssignments {...filterProps} />
    </>
  )
}
