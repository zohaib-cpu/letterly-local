import React, { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { columns } from './columns'
import { useAdminGlobalAssignments } from '@/services/query/useAdminGlobalAssignments'
import { useOrganization } from '@/hooks/useOrganization'
import Table from '@/components/common/table/table'
import { ViewError } from '@/components/common/view-error/view-error'
import { useStudentId } from '@/hooks/useStudentId'
import { FiltersContextValue } from '@/context/filters/types'

export const TableAssignments: React.FC<FiltersContextValue> = (props) => {
  const { search, page, take, filterValues, setPage } = props
  const { organization } = useOrganization()
  const { studentId } = useStudentId()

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

  const apiFilters = {
    search,
    page,
    take,
    // Student view needs rich status and submission data for badges and progress display
    include: 'status,latestSubmission,latestFeedback',
    ...mappedFilterValues,
    ...(studentId ? { student: [[studentId]] } : {})
  }

  const { data, error, isError, isPending } = useAdminGlobalAssignments([
    organization,
    apiFilters as any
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
