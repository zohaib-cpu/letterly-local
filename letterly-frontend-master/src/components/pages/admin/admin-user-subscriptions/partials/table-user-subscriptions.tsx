'use client'

import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { columns } from './columns'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import Table from '@/components/common/table/table'
import { useAdminUserSubscriptions } from '@/services/query/useAdminUserSubscriptions'

export const TableUserSubscriptions: React.FC = () => {
  const { organization } = useOrganization()

  const { data, error, isError, isPending } = useAdminUserSubscriptions([organization])

  if (isPending) {
    return <ViewLoadingTable />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  if (!data || data.length === 0) {
    return (
      <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-gray-600">
        <p>No user subscriptions found for this organization.</p>
      </div>
    )
  }

  return (
    <Table
      pageSize={data.length || 10}
      columns={columns as ColumnDef<unknown, unknown>[]}
      data={data as unknown[]}
      totalPages={1}
      totalRecords={data.length}
      currentPage={1}
      onPageChange={() => {}}
    />
  )
}
