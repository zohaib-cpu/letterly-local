import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import Table from '../../../../../common/table/table'
import { useFiltersContext } from '../../../../../../context/filters/filters-provider'
import { columns } from './columns'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import { useGetAllSubmissions } from '@/services/query/useGetAllSubmissions'

export const TableWaitingForPublication: React.FC = () => {
  const { organization } = useOrganization()
  const { page, setPage, take } = useFiltersContext()

  const { data, error, isError, isPending } = useGetAllSubmissions([
    organization,
    {
      allowedForPublication: true,
      approvedForPublication: true,
      published: false,
      page: page,
      take: take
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
