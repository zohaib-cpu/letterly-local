import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { columns } from './columns'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import { useGetAllSubmissions } from '@/services/query/useGetAllSubmissions'
import Table from '@/components/common/table/table'
import { FiltersContextValue } from '@/context/filters/types'

export const TableActivityHistory: React.FC<FiltersContextValue> = (props) => {
  const { page, search, take, filterValues, setPage } = props
  const { organization } = useOrganization()

  const { data, error, isError, isPending } = useGetAllSubmissions([
    organization,
    {
      ...filterValues,
      search,
      page,
      take
    }
  ])

  if (isPending) {
    return <ViewLoadingTable />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <>
      <Table
        pageSize={take}
        columns={columns as ColumnDef<unknown, unknown>[]}
        data={data.rawData.data as unknown[]}
        totalPages={data.totalPages}
        totalRecords={data.totalRecords}
        currentPage={page}
        onPageChange={(page) => setPage(page)}
      />
    </>
  )
}
