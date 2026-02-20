import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import Table from '@/components/common/table/table'
import { columns } from './columns'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import { useAdminOrganizationUsers } from '@/services/query/useAdminOrganizationUsers'
import { FiltersContextValue } from '@/context/filters/types'

export const TableUsers: React.FC<FiltersContextValue> = (props) => {
  const { take, page, filterValues, setPage, search } = props
  const { organization } = useOrganization()

  const { data, error, isError, isPending } = useAdminOrganizationUsers([
    organization,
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
