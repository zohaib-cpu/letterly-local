'use client'

import React from 'react'
import { DialogKnowledgePointCreate } from './dialog-knowledge-point/dialog-knowledge-point-create'
import { FILTERS_DEFINITION, TABS_IDS } from '../../consts'
import { useAdminKnowledgePointsFilters } from '@/components/pages/admin/admin-knowledge-points-management/partials/knowledge-points-tab/hooks/useAdminKnowledgePointsFilters'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FiltersContextValue } from '@/context/filters/types'

export const FiltersKnowledgePointsHeader: React.FC<FiltersContextValue> = (props) => {
  const filtersData = useAdminKnowledgePointsFilters()

  return (
    <FiltersHeader
      filtersData={filtersData}
      filtersDefinition={FILTERS_DEFINITION[TABS_IDS.KP] ?? []}
      headerComponent={<DialogKnowledgePointCreate />}
      {...props}
    />
  )
}
