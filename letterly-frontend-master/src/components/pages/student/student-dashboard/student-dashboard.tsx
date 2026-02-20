'use client'

import { useParentChildDetails } from '../../../../hooks/useParentChildDetails'
import { useScope } from '../../../../hooks/useScope'
import MyClasses from './partials/my-classes'
import { useOrganization } from 'hooks/useOrganization'
import React from 'react'
import { RecentlyCompleted } from './partials/recently-completed'
import { Calendar, MyInsights, UpcomingAssignments, InformationCards } from './partials'
import Feedback from './partials/feedback'
import { useStudentDashboard } from '@/services/query/useStudentDashboard'
import { ProfileInfo } from './partials/profile-info'
import { NotificationsDashboardBanner } from '@/components/common/notifications/notifications-dashboard-banner/notifications-dashboard-banner'

export const StudentDashboard: React.FC = () => {
  const { organization } = useOrganization()
  const { currentScope, currentUserType } = useScope()
  const { parentHeaders } = useParentChildDetails()

  const { data, isPending, isError, error } = useStudentDashboard([
    organization,
    {
      headers: parentHeaders
    }
  ])

  return (
    <>
      <NotificationsDashboardBanner currentUserType={currentUserType} />
      <div className="flex gap-14 flex-col xl:flex-row">
        <div className="flex-1">
          <ProfileInfo />
          <div className="mt-6">
            <Calendar />
          </div>
          <div className="mt-6">
            <UpcomingAssignments />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <Feedback
              data={data?.feedbackData || []}
              isPending={isPending}
              error={isError ? error : undefined}
              currentScope={currentScope}
            />
            <RecentlyCompleted
              data={data?.recentlyCompletedData || []}
              isPending={isPending}
              error={isError ? error : undefined}
              currentScope={currentScope}
            />
          </div>
        </div>
        <aside className="w-full lg:max-w-[300px] xl:max-w-[400px] space-y-4">
          <MyInsights />
          <MyClasses />
          <InformationCards />
        </aside>
      </div>
    </>
  )
}
