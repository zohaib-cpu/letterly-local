'use client'

import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import Table from '@/components/common/table/table'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { columns } from './columns'
import { useOrganization } from '@/hooks/useOrganization'
import { useKnowledgePointOwners } from '@/services/query/useKnowledgePointOwners'
import { FiltersContextValue } from '@/context/filters/types'

export const TableKnowledgePointOwners: React.FC<FiltersContextValue> = (props) => {
  const { search, take, page, filterValues, setPage } = props
  const { organization } = useOrganization()

  const {
    data: knowledgePointsData,
    error: knowledgePointsError,
    isError: isKnowledgePointsError,
    isPending: isKnowledgePointsPending
  } = useKnowledgePointOwners([
    organization,
    {
      search: search,
      page: page,
      take: take,
      ...filterValues
    }
  ])

  if (isKnowledgePointsPending) {
    return <ViewLoadingTable />
  }

  if (isKnowledgePointsError) {
    return <ViewError error={knowledgePointsError} />
  }

  return (
    <Table
      pageSize={take}
      columns={columns as ColumnDef<unknown, unknown>[]}
      data={knowledgePointsData.rawData.data as unknown[]}
      totalPages={knowledgePointsData.totalPages}
      totalRecords={knowledgePointsData.totalRecords}
      currentPage={page}
      onPageChange={(page) => setPage(page)}
    />
  )
}
