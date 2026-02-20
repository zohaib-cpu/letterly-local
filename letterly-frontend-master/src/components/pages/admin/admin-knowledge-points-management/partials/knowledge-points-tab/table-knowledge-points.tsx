'use client'

import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import Table from '@/components/common/table/table'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { columns } from './columns'
import { useOrganization } from '@/hooks/useOrganization'
import { useKnowledgePoints } from '@/services/query/useKnowledgePoints'
import { FiltersContextValue } from '@/context/filters/types'

export const TableKnowledgePoints: React.FC<FiltersContextValue> = (props) => {
  const { search, page, take, filterValues, setPage } = props
  const { organization } = useOrganization()

  const { data, error, isError, isPending } = useKnowledgePoints([
    organization,
    {
      search: search,
      page: page,
      take: take,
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
