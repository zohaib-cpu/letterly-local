import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import Table from '@/components/common/table/table'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { columns } from './columns'
import { useStudentAssignments } from '@/services/query/useStudentAssignments'
import { FiltersContextValue } from '@/context/filters/types'

interface TableAssignmentsProps extends FiltersContextValue {
  organization: string
  classTopicId: number
  classId: number
  parentHeaders: any
  isRefreshing?: boolean
}

export const TableAssignments: React.FC<TableAssignmentsProps> = ({
  organization,
  classTopicId,
  classId,
  parentHeaders,
  search,
  page,
  take,
  filterValues,
  setPage,
  isRefreshing
}) => {
  const { data, error, isError, isPending } = useStudentAssignments([
    organization,
    classId,
    classTopicId,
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
