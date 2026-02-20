import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { useParentChildDetails } from '../../../../../hooks/useParentChildDetails'
import Table from '../../../../common/table/table'
import { ViewError } from '../../../../common/view-error/view-error'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { columns } from './columns'
import { useStudentGlobalAssignments } from '@/services/query/useStudentGlobalAssignments'
import { useOrganization } from '@/hooks/useOrganization'
import { FiltersContextValue } from '@/context/filters/types'

interface TableAssignmentsProps extends FiltersContextValue {
  isRefreshing?: boolean
}

export const TableAssignments: React.FC<TableAssignmentsProps> = (props) => {
  const { filterValues, search, page, take, setPage, isRefreshing } = props

  const { organization } = useOrganization()

  const { parentHeaders } = useParentChildDetails()

  const { data, error, isError, isPending } = useStudentGlobalAssignments([
    organization,
    {
      ...filterValues,
      search: search,
      page: page,
      take: take
    },
    { headers: parentHeaders }
  ])

  if (isPending || isRefreshing) {
    return <ViewLoadingTable />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <Table
      pageSize={take}
      columns={columns as ColumnDef<unknown, unknown>[]}
      data={data?.activeAssignments as unknown[]}
      totalPages={data.totalPages}
      totalRecords={data.totalRecords}
      currentPage={page}
      onPageChange={(page) => setPage(page)}
    />
  )
}
