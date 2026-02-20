import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import Table from '@/components/common/table/table'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { columns } from './columns'
import { useOrganization } from '@/hooks/useOrganization'
import { useAdminOrganizationClassTopics } from '@/services/query/useAdminOrganizationClassTopics'
import { FiltersContextValue } from '@/context/filters/types'

export const TableLessons: React.FC<FiltersContextValue> = (props) => {
  const { filterValues, page, take, search, setPage } = props
  const { organization } = useOrganization()

  const { data, error, isError, isPending } = useAdminOrganizationClassTopics([
    organization,
    {
      ...filterValues,
      page,
      take,
      search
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
      data={data.rawData.data}
      totalPages={data.totalPages}
      totalRecords={data.totalRecords}
      currentPage={page}
      onPageChange={(page) => setPage(page)}
    />
  )
}
