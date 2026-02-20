import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { useFiltersContext } from '@/context/filters/filters-provider'
import Table from '@/components/common/table/table'
import { columns } from './columns'
import { useAdminStudentEnrollments } from '@/services/query/useAdminStudentEnrollments'
import { useOrganization } from '@/hooks/useOrganization'
import { useStudentId } from '@/hooks/useStudentId'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'

export const SnapshotTable: React.FC = () => {
  const { organization } = useOrganization()
  const { studentId } = useStudentId()
  const { page, setPage, take, search } = useFiltersContext()

  const { data, isPending, isError, error } = useAdminStudentEnrollments([
    String(studentId),
    organization,
    {
      search: search,
      page: page,
      take: take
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
      title="Enrollments"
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
