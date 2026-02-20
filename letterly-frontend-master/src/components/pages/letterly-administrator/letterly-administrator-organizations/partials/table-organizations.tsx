import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import Table from '../../../../common/table/table'
import { ViewError } from '../../../../common/view-error/view-error'
import { ViewLoadingTable } from '../../../../common/view-loading/view-loading-table'
import { columns } from './columns'
import { FiltersContextValue } from '@/context/filters/types'
import { useLetterlyAdministratorOrganizations } from '@/services/query/useLetterlyAdministratorOrganizations'

export const TableOrganizations: React.FC<FiltersContextValue> = (props) => {
  const { page, take, setPage } = props
  const { data, error, isError, isPending } = useLetterlyAdministratorOrganizations([
    {
      take,
      page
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
      data={data?.rawData.data as unknown[]}
      totalPages={data.totalPages}
      totalRecords={data.totalRecords}
      currentPage={page}
      onPageChange={(page) => setPage(page)}
    />
  )
}
