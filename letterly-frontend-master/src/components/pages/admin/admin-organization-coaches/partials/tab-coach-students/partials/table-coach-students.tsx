import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import Table from '@/components/common/table/table'
import { columns } from './columns'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import { useAdminCoachStudents } from '@/services/query/useAdminCoachStudents'
import { useCoachStudentsContext } from './coach-students-provider'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { AlertCircle } from 'lucide-react'
import { FiltersContextValue } from '@/context/filters/types'

export const TableCoachStudents: React.FC<FiltersContextValue> = (props) => {
  const { search, page, take, setPage } = props
  const { organization } = useOrganization()
  const { selectedCoach, initialCoachId } = useCoachStudentsContext()

  const queryId = Number(initialCoachId)
    ? Number(initialCoachId)
    : selectedCoach?.value
      ? selectedCoach.value
      : undefined

  const { data, error, isError, isPending } = useAdminCoachStudents(
    [
      queryId as number,
      organization,
      {
        search,
        page,
        take
      }
    ],
    {
      enabled: !!queryId
    }
  )

  if (!queryId) {
    return (
      <Alert variant="default" className="space-y-4 bg-white">
        <AlertCircle className="h-4 w-4 mr-2" />
        <AlertDescription>
          Please select a coach from the dropdown above to view their assigned students.
        </AlertDescription>
      </Alert>
    )
  }

  if (isPending) {
    return <ViewLoadingTable />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <Table
      pageSize={take}
      columns={columns as ColumnDef<unknown, unknown>[]}
      data={data.rawData.data as unknown[]}
      totalPages={data.totalPages}
      totalRecords={data.totalRecords}
      currentPage={page}
      onPageChange={(page) => setPage(page)}
    />
  )
}
