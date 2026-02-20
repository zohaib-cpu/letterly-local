import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import Table from '@/components/common/table/table'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { columns } from './columns'
import { FiltersContextValue } from '@/context/filters/types'
import { useLetterlyAdministratorUsers } from '@/services/query/useLetterlyAdministratorUsers'

export const TableUsers: React.FC<FiltersContextValue> = (props) => {
  const { page, take, search, setPage, filterValues } = props

  const { data, isError, isPending, error } = useLetterlyAdministratorUsers([
    {
      page: page,
      take: take,
      search: search,
      ...filterValues
    }
  ])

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
