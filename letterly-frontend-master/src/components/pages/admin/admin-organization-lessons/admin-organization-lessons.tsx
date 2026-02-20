'use client'

import React from 'react'
import { TableLessons } from '@/components/pages/admin/admin-organization-lessons/partials/table-lessons'
import { FiltersLessonsHeader } from '@/components/pages/admin/admin-organization-lessons/partials/filters-lessons-header'
import { useFiltersContext } from '@/context/filters/filters-provider'
import { URL_PARAMS } from '@/data/url-params'

export const AdminOrganizationLessons = () => {
  const filterProps = useFiltersContext({
    ignoredParams: [URL_PARAMS.CLASS_TOPIC_ID]
  })

  return (
    <section className="space-y-2">
      <FiltersLessonsHeader {...filterProps} />
      <TableLessons {...filterProps} />
    </section>
  )
}
