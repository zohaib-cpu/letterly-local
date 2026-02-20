'use client'

import React from 'react'
import { ViewLoadingNotifications } from '@/components/common/view-loading/view-loading-notifications'
import { ViewError } from '@/components/common/view-error/view-error'
import { Accordion } from '@/components/ui/accordion'
import Pagination from '@/components/common/pagination/pagination'
import { EmailActivityItem } from '@/components/pages/shared/shared-notifications/partials/tab-email-activity/partials/email-activity-item'
import { useNotificationsEmails } from '@/services/query/useNotificationsEmails'
import { FiltersContextValue } from '@/context/filters/types'

export const EmailActivityList: React.FC<FiltersContextValue> = (props) => {
  const { take, page, setPage, filterValues } = props

  const { data, isPending, isError, error } = useNotificationsEmails([
    {
      page: page,
      take: take,
      ...filterValues
    }
  ])

  if (isPending) {
    return <ViewLoadingNotifications count={take} />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  if (!data?.rawData?.data || data.rawData.data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <p className="text-gray-500 text-sm">You are all set. No new notifications.</p>
      </div>
    )
  }

  return (
    <>
      <Accordion type="single" collapsible className="w-full flex flex-col gap-2">
        {data.rawData.data.map((email) => (
          // @ts-expect-error api types
          <EmailActivityItem key={email.id} {...email} />
        ))}
      </Accordion>
      <Pagination
        currentPage={page}
        totalPages={data.totalPages}
        pageSize={take}
        totalRecords={data.totalRecords}
        onPageChange={(page) => setPage(page)}
      />
    </>
  )
}
