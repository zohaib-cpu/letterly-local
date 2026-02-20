import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import Table from '../../../../../../common/table/table'
import { columns } from './columns'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import { useRubricNames } from '@/services/query/useRubricNames'
import { FiltersContextValue } from '@/context/filters/types'

export const TableRubricNames: React.FC<FiltersContextValue> = (props) => {
  const { take, page, setPage } = props
  const { organization } = useOrganization()

  const { data, error, isError, isPending } = useRubricNames([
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
