'use client'

import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { columns } from './columns'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import Table from '@/components/common/table/table'
import { useAdminSubscriptionPlans } from '@/services/query/useAdminSubscriptionPlans'
import { AddSubscriptionPlan } from './add-subscription-plan'

export const TableSubscriptionPlans: React.FC = () => {
  const { organization } = useOrganization()

  const { data, error, isError, isPending } = useAdminSubscriptionPlans([organization])

  if (isPending) {
    return <ViewLoadingTable />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  // Determine if Add button should be disabled
  // Only check active (non-deleted) plans when determining if monthly/yearly plans exist
  const activePlans = data?.filter((plan) => !plan.isDeleted) || []
  const hasMonthly = activePlans.some((plan) => plan.billingInterval === 'month')
  const hasYearly = activePlans.some((plan) => plan.billingInterval === 'year')
  // Disable button when both active monthly and yearly plans exist
  const isAddButtonDisabled = hasMonthly && hasYearly

  if (!data || data.length === 0) {
    return (
      <div className="space-y-4">
        <div className="flex justify-end mt-0 mb-0 pt-[15px]">
          <AddSubscriptionPlan availableIntervals={['month', 'year']} disabled={false} />
        </div>
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-gray-600">
          <p>No subscription plans found for this organization.</p>
        </div>
      </div>
    )
  }

  // Determine which intervals are available (not yet created)
  const availableIntervals: ('month' | 'year')[] = []
  if (!hasMonthly) availableIntervals.push('month')
  if (!hasYearly) availableIntervals.push('year')

  return (
    <div className="space-y-4">
      <div className="flex justify-end mt-0 mb-0 pt-[15px]">
        <AddSubscriptionPlan availableIntervals={availableIntervals} disabled={isAddButtonDisabled} />
      </div>
      <Table
        pageSize={data.length || 10}
        columns={columns as ColumnDef<unknown, unknown>[]}
        data={data as unknown[]}
        totalPages={1}
        totalRecords={data.length}
        currentPage={1}
        onPageChange={() => {}}
      />
    </div>
  )
}
