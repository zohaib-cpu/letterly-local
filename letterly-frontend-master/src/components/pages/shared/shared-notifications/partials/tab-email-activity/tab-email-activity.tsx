'use client'
import React from 'react'
import { EmailActivityList } from '@/components/pages/shared/shared-notifications/partials/tab-email-activity/partials/email-activity-list'
import { FiltersEmailActivityHeader } from '@/components/pages/shared/shared-notifications/partials/tab-email-activity/partials/filters-email-activity-header'
import { useFiltersContext } from '@/context/filters/filters-provider'

export const TabEmailActivity: React.FC = () => {
  const filterProps = useFiltersContext()

  return (
    <section className="space-y-4">
      <FiltersEmailActivityHeader {...filterProps} />
      <EmailActivityList {...filterProps} />
    </section>
  )
}
