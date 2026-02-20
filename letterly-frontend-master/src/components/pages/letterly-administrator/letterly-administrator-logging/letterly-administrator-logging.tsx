'use client'

import { TableLogging } from './partials/table-logging'

import React from 'react'
import { useFiltersContext } from '@/context/filters/filters-provider'
import { FiltersLoggingHeader } from '@/components/pages/letterly-administrator/letterly-administrator-logging/partials/filters-logging-header'

export const LetterlyAdministratorLogging = () => {
  const filterProps = useFiltersContext()

  return (
    <section className="space-y-2">
      <FiltersLoggingHeader {...filterProps} />
      <TableLogging {...filterProps} />
    </section>
  )
}
