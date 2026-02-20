'use client'

import Pagination from '@/components/common/pagination/pagination'
import NotificationList from '@/components/common/notifications/notification-list/notification-list'
import { useNotifications } from '@/services/query/useNotifications'
import { ViewLoadingNotifications } from '@/components/common/view-loading/view-loading-notifications'
import { ViewError } from '@/components/common/view-error/view-error'
import React from 'react'
import { FiltersContextValue } from '@/context/filters/types'

export const EventsList: React.FC<{ showDismissed: boolean } & FiltersContextValue> = (props) => {
  const { showDismissed, page, take, filterValues, setPage } = props

  const { data, isPending, isError, error } = useNotifications([
    {
      page,
      take,
      ...(!showDismissed && { acknowledged: false }),
      ...filterValues
    }
  ])

  if (isPending) {
    return <ViewLoadingNotifications count={take} />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <>
      <NotificationList data={data.rawData.data} />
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
