import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { useOrganization } from '@/hooks/useOrganization'
import { useCoachGlobalAssignments } from '@/services/query/useCoachGlobalAssignments'
import { ColumnDef } from '@tanstack/react-table'
import Table from 'components/common/table/table'
import { columns } from './columns'
import React, { useEffect } from 'react'
import { FiltersContextValue } from '@/context/filters/types'
import { DEFAULT_FILTER_VALUES } from '@/components/pages/coach/coach-dashboard/consts'

export const TableAssignments: React.FC<FiltersContextValue> = (props) => {
  const { search, page, take, filterValues, setPage, setFilterValues } = props
  const { organization } = useOrganization()

  useEffect(() => {
    // Dirty approach - applied default assignmentStatus when assignmentStatus param exists (reference useCoachMenu)
    if (filterValues.assignmentStatus === '') {
      setFilterValues(DEFAULT_FILTER_VALUES)
    }
  }, [filterValues])

  const { data, error, isError, isPending } = useCoachGlobalAssignments([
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
