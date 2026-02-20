import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import Table from '@/components/common/table/table'
import { getColumns } from './columns'
import { useScope } from '@/hooks/useScope'
import { useAdminStudents } from '@/services/query/useAdminStudents'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import { SiblingsExpanded } from './siblings-expanded'
import { FiltersContextValue } from '@/context/filters/types'

export const TableStudents: React.FC<FiltersContextValue> = (props) => {
  const { filterValues, search, page, take, setPage } = props
  const { organization } = useOrganization()
  const { currentScope } = useScope()

  const convertToNumber = (value: string | number): number => {
    return typeof value === 'string' ? parseInt(value, 10) : value
  }

  const convertToNumberArray = (value: any): number[] | undefined => {
    if (!value) return undefined
    if (Array.isArray(value)) {
      return value.map((id) => convertToNumber(id))
    }
    return [convertToNumber(value)]
  }

  const apiFilters = {
    ...(Array.isArray(filterValues.programIds) && filterValues.programIds.length > 0
      ? {
          programId: convertToNumber(filterValues.programIds[0])
        }
      : {}),
    ...(Array.isArray(filterValues.courseIds) && filterValues.courseIds.length > 0
      ? {
          courseId: convertToNumber(filterValues.courseIds[0])
        }
      : {}),
    ...(Array.isArray(filterValues.classIds) && filterValues.classIds.length > 0
      ? {
          classIds: filterValues.classIds.map((id) => convertToNumber(id))
        }
      : {}),
    ...(Array.isArray(filterValues.coachIds) && filterValues.coachIds.length > 0
      ? {
          coachIds: filterValues.coachIds.map((id) => convertToNumber(id))
        }
      : {}),
    ...(filterValues.assignmentStatusIds
      ? { assignmentStatusIds: convertToNumberArray(filterValues.assignmentStatusIds) }
      : {}),
    ...(filterValues.userLinkStatus
      ? { userLinkStatus: convertToNumberArray(filterValues.userLinkStatus) }
      : {})
  }

  const { data, error, isError, isPending } = useAdminStudents([
    organization,
    {
      ...apiFilters,
      search,
      page,
      take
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
      columns={getColumns(currentScope) as ColumnDef<unknown, unknown>[]}
      data={data.rawData.data as unknown[]}
      totalPages={data.totalPages}
      totalRecords={data.totalRecords}
      currentPage={page}
      onPageChange={(page) => setPage(page)}
      // TODO:  - check this issue with prop
      // eslint-disable-next-line react/no-unused-prop-types
      renderSubComponent={({ row }: { row: any }) => (
        <>{row.original.householdStudentCount > 0 && <SiblingsExpanded id={row.original.id} />}</>
      )}
    />
  )
}
