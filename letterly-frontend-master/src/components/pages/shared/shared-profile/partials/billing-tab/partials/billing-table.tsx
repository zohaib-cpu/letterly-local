import Table from '@/components/common/table/table'
import React, { FC, useOptimistic } from 'react'
import { BillingExpanded } from './billing-expanded'
import { useFiltersContext } from '@/context/filters/filters-provider'
import { useUserBilling } from '@/services/query/useUserBilling'
import { useOrganization } from '@/hooks/useOrganization'
import { ColumnDef } from '@tanstack/react-table'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import { columns } from './columns'
import { GenerateCsvButton } from '@/components/common/generate-csv-button/generate-csv-button'

export const BillingTable: FC = () => {
  const { page, setPage, take } = useFiltersContext()
  const { organization } = useOrganization()
  useOptimistic
  const { data, isPending, isError, error } = useUserBilling([
    organization,
    {
      page: page,
      take
    }
  ])

  if (isPending) {
    return <ViewLoadingTable />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  // @ts-expect-error -- type
  const csvData = data.rawData.data.map(({ id, paymentUSD, paymentDate }) => ({
    id,
    paymentUSD,
    paymentDate
  }))

  return (
    <React.Fragment>
      <GenerateCsvButton data={csvData} filename="billing_data.csv" />
      <Table
        pageSize={take}
        columns={columns as ColumnDef<unknown, unknown>[]}
        /* @ts-expect-error - type */
        data={data.rawData.data as unknown[]}
        totalPages={data.totalPages}
        totalRecords={data.totalRecords}
        currentPage={page}
        onPageChange={(page) => setPage(page)}
        /* @ts-expect-error - type */
        renderSubComponent={({ row }) => <BillingExpanded subRows={row.original.userCourses} />}
      />
    </React.Fragment>
  )
}
