'use client'

import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import Table from '@/components/common/table/table'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { columns } from './columns'
import { useOrganization } from '@/hooks/useOrganization'
import { useKnowledgePointClassifications } from '@/services/query/useKnowledgePointClassifications'
import { FiltersContextValue } from '@/context/filters/types'

export const TableKnowledgePointClassifications: React.FC<FiltersContextValue> = (props) => {
  const { search, page, take, setPage } = props
  const { organization } = useOrganization()

  const { data, error, isError, isPending } = useKnowledgePointClassifications([
    organization,
    {
      search: search,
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
