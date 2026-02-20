'use client'

import Table from '@/components/common/table/table'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { useOrganization } from '@/hooks/useOrganization'
import { useDocumentTagsTypes } from '@/services/query/useDocumentTagsTypes'
import { columns } from './columns'
import { ColumnDef } from '@tanstack/react-table'
import React from 'react'
import { FiltersContextValue } from '@/context/filters/types'

export const TableDocumentTags: React.FC<FiltersContextValue> = (props) => {
  const { take, page, setPage } = props
  const { organization } = useOrganization()

  const { data, isPending, isError, error } = useDocumentTagsTypes([
    organization,
    {
      take: take,
      page: page
    }
  ])

  if (isPending) {
    return <ViewLoadingTable />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <div className="flex flex-col mt-4">
      <Table
        pageSize={take}
        columns={columns as ColumnDef<unknown, unknown>[]}
        data={data.rawData.data as unknown[]}
        totalPages={data.totalPages}
        totalRecords={data.totalRecords}
        currentPage={page}
        onPageChange={(page) => setPage(page)}
      />
    </div>
  )
}
