'use client'

import Table from '@/components/common/table/table'
import React from 'react'
import { useOrganization } from '@/hooks/useOrganization'
import { ColumnDef } from '@tanstack/react-table'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import { columns } from './columns'
import { usePayments } from '@/services/query/usePayments'
import { BillingHistoryExpanded } from './billing-history-expanded'
import { FiltersContextValue } from '@/context/filters/types'

export const TableBillingHistory: React.FC<FiltersContextValue> = (props) => {
  const { page, take, setPage, search, filterValues } = props
  const { organization } = useOrganization()

  // Extract date range values
  const purchaseDateStart =
    filterValues.purchaseDateFrom instanceof Date
      ? filterValues.purchaseDateFrom.toISOString()
      : undefined

  const purchaseDateEnd =
    filterValues.purchaseDateTo instanceof Date
      ? filterValues.purchaseDateTo.toISOString()
      : undefined

  // Extract other filter values
  const programId =
    Array.isArray(filterValues.programId) && filterValues.programId.length > 0
      ? Number(filterValues.programId[0])
      : undefined

  const courseId =
    Array.isArray(filterValues.courseId) && filterValues.courseId.length > 0
      ? Number(filterValues.courseId[0])
      : undefined

  const classId =
    Array.isArray(filterValues.classId) && filterValues.classId.length > 0
      ? Number(filterValues.classId[0])
      : undefined

  const { data, isPending, isError, error } = usePayments([
    organization,
    {
      page: page,
      take,
      search,
      purchaseDateStart,
      purchaseDateEnd,
      ...(programId !== undefined ? { programId } : {}),
      ...(courseId !== undefined ? { courseId } : {}),
      ...(classId !== undefined ? { classId } : {})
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
      renderSubComponent={({ row }) => (
        // @ts-expect-error -- type?
        <BillingHistoryExpanded subRows={row.original.userCourses} />
      )}
    />
  )
}
