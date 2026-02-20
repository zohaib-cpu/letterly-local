'use client'

import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { columns } from './columns'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import Table from '@/components/common/table/table'
import { useFiltersContext } from '@/context/filters/filters-provider'
import { useAdminPrograms } from '@/services/query/useAdminPrograms'

export const TablePrograms: React.FC = () => {
  const { take, page, setPage } = useFiltersContext()
  const { organization } = useOrganization()

  const { data, error, isError, isPending } = useAdminPrograms([
    organization,
    {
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
