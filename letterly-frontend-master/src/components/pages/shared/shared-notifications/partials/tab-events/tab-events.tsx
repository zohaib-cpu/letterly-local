'use client'

import React, { useState } from 'react'
import { EventsList } from '@/components/pages/shared/shared-notifications/partials/tab-events/partials/events-list'
import { FiltersEventsHeader } from '@/components/pages/shared/shared-notifications/partials/tab-events/partials/filters-events-header'
import { useFiltersContext } from '@/context/filters/filters-provider'

export const TabEvents = () => {
  const [showDismissed, setShowDismissed] = useState(false)
  const filterProps = useFiltersContext()

  const handleDismissedToggle = (checked: boolean) => {
    setShowDismissed(checked)
  }

  return (
    <div className="space-y-4">
      <FiltersEventsHeader
        showDismissed={showDismissed}
        handleDismissedToggle={handleDismissedToggle}
        {...filterProps}
      />

      <EventsList showDismissed={showDismissed} {...filterProps} />
    </div>
  )
}
