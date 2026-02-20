import React, { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import Table from '@/components/common/table/table'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { columns } from './columns'
import { useOrganization } from '@/hooks/useOrganization'
import { useAdminGlobalAssignments } from '@/services/query/useAdminGlobalAssignments'
import { FiltersContextValue } from '@/context/filters/types'

interface TableAssignmentsProps extends FiltersContextValue {
  isRefreshing?: boolean
}

export const TableAssignments: React.FC<TableAssignmentsProps> = (props) => {
  const { page, take, search, filterValues, setPage, isRefreshing } = props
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

  const {
    data: assignmentData,
    error: assignmentError,
    isError: isAssignmentError,
    isPending: isAssignmentPending
  } = useAdminGlobalAssignments([
    organization,
    {
      search: search,
      page: page,
      take: take,
      ...mappedFilterValues
    } as any // Type assertion to work around generated API type issue
  ])

  if (isAssignmentPending || isRefreshing) {
    return <ViewLoadingTable />
  }

  if (isAssignmentError) {
    return <ViewError error={assignmentError} />
  }

  return (
    <Table
      pageSize={take}
      columns={columns as ColumnDef<unknown, unknown>[]}
      data={assignmentData.rawData.data as unknown[]}
      totalPages={assignmentData.totalPages}
      totalRecords={assignmentData.totalRecords}
      currentPage={page}
      onPageChange={(page) => setPage(page)}
    />
  )
}
