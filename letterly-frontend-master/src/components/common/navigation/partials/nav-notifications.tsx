'use client'

import { Bell } from 'lucide-react'
import NotificationList from '../../notifications/notification-list/notification-list'
import { Button } from 'components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from 'components/ui/dropdown-menu'
import Link from 'next/link'
import { Routes } from '@/data/routes'
import { useOrganization } from '@/hooks/useOrganization'
import { useScope } from '@/hooks/useScope'
import { useNotifications } from '@/services/query/useNotifications'
import { ViewError } from '../../view-error/view-error'
import { ViewLoadingNotifications } from '../../view-loading/view-loading-notifications'
import { USER_TYPE } from '@/data/user-type'

const notificationRoutes = {
  STUDENT: Routes.STUDENT_NOTIFICATIONS,
  COACH: Routes.COACH_NOTIFICATIONS,
  PARENT: Routes.PARENT_NOTIFICATIONS,
  ADMIN: Routes.ADMIN_NOTIFICATIONS,
  LETTERLY_ADMINISTRATOR: Routes.LETTERLY_ADMINISTRATOR_NOTIFICATIONS,
  SUPER_ADMIN: Routes.SUPER_ADMIN_NOTIFICATIONS
} as const

const LETTERLY_ADMIN_TYPE: USER_TYPE = 'LETTERLY_ADMINISTRATOR'

export default function NavNotifications() {
  const { organization } = useOrganization()
  const { currentUserType } = useScope()

  const { data, isPending, isError, error } = useNotifications([
    {
      take: 3,
      acknowledged: false
    }
  ])

  const getNotificationRoute = () => {
    const route =
      notificationRoutes[currentUserType as keyof typeof notificationRoutes] ||
      Routes.STUDENT_NOTIFICATIONS

    if (currentUserType === LETTERLY_ADMIN_TYPE) {
      return `${route}`
    }

    return `/${organization}${route}`
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className="relative outline-none">
        {(data?.totalRecords ?? 0) > 0 && (
          <div
            className="absolute top-[-7px] right-[-4px] bg-primary text-white font-normal text-xs rounded-full
        h-4 w-4 flex items-center justify-center"
          >
            {data?.totalRecords}
          </div>
        )}
        <Bell className="fill-white" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="bottom"
        align="end"
        sideOffset={17}
        alignOffset={-10}
        className="pl-8 pr-3.5 pt-6 pb-5 border-gray-200 bg-gray-50"
      >
        <div>
          <div className="scrollbar-thin scrollbar-thumb-secondary-900 scrollbar-track-gray-100 overflow-y-auto max-h-[380px]">
            <div className="mr-3 max-w-[490px]">
              {isPending ? (
                <ViewLoadingNotifications />
              ) : (
                <NotificationList data={data.rawData.data} />
              )}
            </div>
          </div>
          {/* TODO: button props asChild missing -- at the moment broken functionality */}
          <Button variant="link" className="flex ml-auto">
            <Link href={getNotificationRoute()}>All Notifications</Link>
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
