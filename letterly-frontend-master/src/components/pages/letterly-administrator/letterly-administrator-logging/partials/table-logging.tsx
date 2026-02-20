import React from 'react'
import { ViewError } from '../../../../common/view-error/view-error'
import { ViewLoadingTable } from '../../../../common/view-loading/view-loading-table'
import { FiltersContextValue } from '@/context/filters/types'
import { useLetterlyAdministratorLogging } from '@/services/query/useLetterlyAdministratorLogging'
import { columns } from '@/components/pages/letterly-administrator/letterly-administrator-logging/partials/columns'
import { ColumnDef } from '@tanstack/react-table'
import Table from '@/components/common/table/table'

export const TableLogging: React.FC<FiltersContextValue> = (props) => {
  const { filterValues, setPage, page } = props
  const { data, error, isError, isPending } = useLetterlyAdministratorLogging([
    {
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
        columns={columns as ColumnDef<unknown, unknown>[]}
        data={data?.rawData as unknown[]}
        currentPage={page}
        onPageChange={(page) => setPage(page)}
        totalPages={1}
        totalRecords={1}
      />
    </>
  )
}
