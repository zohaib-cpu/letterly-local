import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import Table from '../../../../common/table/table'
import { columns } from './columns'
import { useAdminAssignments } from '@/services/query/useAdminAssignments'
import { useClassId } from '@/hooks/useClassId'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import { FiltersContextValue } from '@/context/filters/types'
import { useHighlightedAssignments } from '@/context/highlighted-assignments-provider'

interface TableAssignmentsProps extends FiltersContextValue {
  classTopicId: number
}

export const TableAssignments: React.FC<TableAssignmentsProps> = (props) => {
  const { page, take, setPage, classTopicId } = props
  const { classId } = useClassId()
  const { organization } = useOrganization()
  const { isAssignmentHighlighted } = useHighlightedAssignments()

  const {
    data: assignmentData,
    error: assignmentError,
    isError: isAssignmentError,
    isPending: isAssignmentPending
  } = useAdminAssignments([
    organization,
    classId,
    classTopicId,
    {
      page: page,
      take: take
    }
  ])

  if (isAssignmentPending) {
    return <ViewLoadingTable />
  }

  if (isAssignmentError) {
    return <ViewError error={assignmentError} />
  }

  // Enhanced columns with highlighting functionality
  const enhancedColumns = columns.map((column) => ({
    ...column,
    cell: (props: any) => {
      const isHighlighted = isAssignmentHighlighted(props.row.original.id)
      const cellContent = typeof column.cell === 'function' ? column.cell(props) : props.getValue()

      return (
        <div
          className={isHighlighted ? 'animate-pulse bg-green-100 px-2 py-1 rounded' : ''}
          style={{
            transition: isHighlighted ? 'none' : 'background-color 0.3s ease-out'
          }}
        >
          {cellContent}
        </div>
      )
    }
  }))

  return (
    <Table
      title="Assignments"
      pageSize={take}
      columns={enhancedColumns as ColumnDef<unknown, unknown>[]}
      data={assignmentData.rawData.data as unknown[]}
      totalPages={assignmentData.totalPages}
      totalRecords={assignmentData.totalRecords}
      currentPage={page}
      onPageChange={(page) => setPage(page)}
    />
  )
}
