'use client'

import React from 'react'
import { Classes } from '@/components/pages/coach/coach-classroom/partials/classes'
import { FiltersClassroomHeader } from '@/components/pages/coach/coach-classroom/partials/filters-classroom-header'
import { useFiltersContext } from '@/context/filters/filters-provider'

export const CoachClassroom: React.FC = () => {
  const filterProps = useFiltersContext()

  return (
    <section className="space-y-6">
      <FiltersClassroomHeader {...filterProps} />
      <Classes {...filterProps} />
    </section>
  )
}
