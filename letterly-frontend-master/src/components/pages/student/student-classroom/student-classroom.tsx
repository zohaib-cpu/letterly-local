'use client'

import React from 'react'
import { FiltersClassroomHeader } from '@/components/pages/student/student-classroom/partials/filters-classroom-header'
import { ClassBoxes } from '@/components/pages/student/student-classroom/partials/class-boxes'
import { useFiltersContext } from '@/context/filters/filters-provider'

export const StudentClassroom: React.FC = () => {
  const filterProps = useFiltersContext()

  return (
    <section className="space-y-6">
      <FiltersClassroomHeader {...filterProps} />
      <ClassBoxes {...filterProps} />
    </section>
  )
}
