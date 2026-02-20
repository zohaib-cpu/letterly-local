import { ColumnDef } from '@tanstack/react-table'
import { columns } from './columns'
import React from 'react'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { useCoachStudents } from '../../../../../services/query/useCoachStudents'
import { catchAxiosError } from '../../../../../utils/catch-axios-error'
import Table from '../../../../common/table/table'
import { ViewLoadingTable } from '../../../../common/view-loading/view-loading-table'
import { FiltersContextValue } from '@/context/filters/types'

export const TableStudents: React.FC<FiltersContextValue> = (props) => {
  const { page, take, setPage } = props
  const { organization } = useOrganization()

  const { data, isError, error, isPending } = useCoachStudents([
    organization,
    {
      page,
      take
    }
  ])

  if (isPending) {
    return <ViewLoadingTable />
  }

  if (isError) {
    return catchAxiosError(error)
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
