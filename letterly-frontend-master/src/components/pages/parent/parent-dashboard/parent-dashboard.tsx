'use client'

import React from 'react'
import { useScope } from '../../../../hooks/useScope'
import { NotificationsDashboardBanner } from '../../../common/notifications/notifications-dashboard-banner/notifications-dashboard-banner'

export const ParentDashboard: React.FC = () => {
  const { currentUserType } = useScope()

  return (
    <>
      <section className="space-y-6">
        {currentUserType === 'PARENT' && (
          <NotificationsDashboardBanner currentUserType={currentUserType} />
        )}
        <h1 className="text-3xl font-medium">Parent Dashboard</h1>
      </section>
    </>
  )
}
