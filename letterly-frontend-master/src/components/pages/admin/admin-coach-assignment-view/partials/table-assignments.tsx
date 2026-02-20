import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { useOrganization } from '@/hooks/useOrganization'
import { useAdminCoachGlobalAssignments } from '@/services/query/useAdminCoachGlobalAssignments'
import { ColumnDef } from '@tanstack/react-table'
import Table from 'components/common/table/table'
import { columns } from './columns'
import React, { useEffect, useMemo } from 'react'
import { FiltersContextValue } from '@/context/filters/types'
import { DEFAULT_FILTER_VALUES } from '@/components/pages/admin/admin-coach-assignment-view/consts'

interface TableAssignmentsProps extends FiltersContextValue {
  isRefreshing?: boolean
}

export const TableAssignments: React.FC<TableAssignmentsProps> = (props) => {
  const { search, page, take, filterValues, setPage, setFilterValues, isRefreshing } = props
  const { organization } = useOrganization()

  useEffect(() => {
    // Apply default assignmentStatus when assignmentStatus param exists
    if (filterValues.assignmentStatus === '') {
      setFilterValues(DEFAULT_FILTER_VALUES)
    }
  }, [filterValues, setFilterValues])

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

  const { data, error, isError, isPending } = useAdminCoachGlobalAssignments([
    organization,
    {
      search,
      page,
      take,
      // Coach view needs status data, latest submission dates, and class/coach information
      include: 'status,latestSubmission,class',
      ...mappedFilterValues
    } as any // Type assertion to work around generated API type issue
  ])

  if (isError) {
    return <ViewError error={error} />
  }

  if (isPending || isRefreshing) {
    return <ViewLoadingTable />
  }

  return (
    <div>
      <Table
        pageSize={take}
        columns={columns as ColumnDef<unknown, unknown>[]}
        data={(data?.rawData.data as unknown[]) || []}
        totalPages={data?.totalPages || 0}
        totalRecords={data?.totalRecords || 0}
        currentPage={page}
        onPageChange={(page) => setPage(page)}
      />
    </div>
  )
}
