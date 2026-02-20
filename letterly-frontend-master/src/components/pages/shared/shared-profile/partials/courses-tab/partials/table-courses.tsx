import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { useParentStudentId } from '../../../../../../../hooks/useParentStudentId'
import { useShoppingCart } from '../../../../../../../services/query/useShoppingCart'
import Table from '../../../../../../common/table/table'
import { useFiltersContext } from '../../../../../../../context/filters/filters-provider'
import { useOrganization } from '../../../../../../../hooks/useOrganization'
import { ViewLoadingTable } from '../../../../../../common/view-loading/view-loading-table'
import { ViewError } from '../../../../../../common/view-error/view-error'
import { columns } from './columns'

export const TableCourses: React.FC = () => {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentStudentId()
  const { page, setPage, take } = useFiltersContext()

  const { data, error, isError, isPending } = useShoppingCart([
    organization,
    {
      page: page,
      take: take,
      paid: true
    },
    {
      headers: parentHeaders
    }
  ])

  if (isPending) {
    return (
      <div className="mt-8">
        <ViewLoadingTable />
      </div>
    )
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <Table
      pageSize={take}
      columns={columns as ColumnDef<unknown, unknown>[]}
      data={data.rawData as unknown[]}
      totalPages={data.totalPages}
      totalRecords={data.totalRecords}
      currentPage={page}
      onPageChange={(page) => setPage(page)}
    />
  )
}
