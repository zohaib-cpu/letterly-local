import React, { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import Table from '../../../../../common/table/table'
import { columns } from './columns'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import { useGetAllSubmissions } from '@/services/query/useGetAllSubmissions'
import { FiltersContextValue } from '@/context/filters/types'

export const TableAllAssignments: React.FC<FiltersContextValue> = (props) => {
  const { search, page, take, setPage, filterValues } = props
  const { organization } = useOrganization()

  // Map frontend filter names to backend parameter names
  const mappedFilterValues = useMemo(() => {
    const { classWithProgramCourse, ...otherFilters } = filterValues || {}

    return {
      ...otherFilters,
      // Map classWithProgramCourse to the backend parameter name (convert to numbers)
      ...(classWithProgramCourse && {
        class: Array.isArray(classWithProgramCourse)
          ? classWithProgramCourse.map((id) => parseInt(String(id), 10))
          : [parseInt(String(classWithProgramCourse), 10)]
      })
    }
  }, [filterValues])

  const { data, error, isError, isPending } = useGetAllSubmissions([
    organization,
    {
      ...mappedFilterValues,
      page,
      take,
      search
    } as any // Type assertion to work around generated API type issue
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
