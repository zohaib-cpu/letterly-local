'use client'

import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { columns } from './columns'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import Table from '@/components/common/table/table'
import { useFiltersContext } from '@/context/filters/filters-provider'
import { useAdminCourses } from '@/services/query/useAdminCourses'
import { useCoursesContext } from './courses-context'

export const TableCourses: React.FC = () => {
  const { take, page, setPage } = useFiltersContext()
  const { selectedProgram } = useCoursesContext()
  const { organization } = useOrganization()

  // TODO: dodaj dropdown element - z przejsciem do kursu z wybranym programem, popraw wizualnie select
  const { data, error, isError, isPending } = useAdminCourses([
    organization,
    {
      page: page,
      take: take,
      ...(selectedProgram ? { programId: selectedProgram } : {})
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
