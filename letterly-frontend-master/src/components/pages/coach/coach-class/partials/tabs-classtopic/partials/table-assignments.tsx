import { useFiltersContext } from '../../../../../../../context/filters/filters-provider'
import { useCoachDistinctAssignments } from '../../../../../../../services/query/useCoachDistinctAssignments'
import { ColumnDef } from '@tanstack/react-table'
import Table from '../../../../../../common/table/table'
import { ViewError } from '../../../../../../common/view-error/view-error'
import { ViewLoadingTable } from '../../../../../../common/view-loading/view-loading-table'
import { columns } from './columns'
import React from 'react'
import { URL_PARAMS } from '@/data/url-params'

export interface AssignmentsTableProps {
  organization: string
  classTopicId: number
  classId: number
}

export const TableAssignments: React.FC<AssignmentsTableProps> = ({
  organization,
  classTopicId,
  classId
}) => {
  const { page, setPage, take, filterValues, search } = useFiltersContext({
    ignoredParams: [URL_PARAMS.CLASS_ID, URL_PARAMS.CLASS_TOPIC_ID]
  })

  const { data, error, isError, isPending } = useCoachDistinctAssignments([
    organization,
    classId,
    classTopicId,
    {
      ...filterValues,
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
      columns={columns as ColumnDef<unknown, unknown>[]}
      data={data.rawData.data as unknown[]}
      totalPages={data.totalPages}
      totalRecords={data.totalRecords}
      currentPage={page}
      onPageChange={(page) => setPage(page)}
    />
  )
}
