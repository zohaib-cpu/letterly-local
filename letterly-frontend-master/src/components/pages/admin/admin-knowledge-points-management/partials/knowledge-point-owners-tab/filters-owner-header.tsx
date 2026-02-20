'use client'

import React from 'react'
import { FILTERS_DEFINITION, TABS_IDS } from '../../consts'
import { AssignOwnerAction } from './assign-owner-action'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { useAdminKnowledgePointsOwnersFilters } from '@/components/pages/admin/admin-knowledge-points-management/partials/knowledge-point-owners-tab/hooks/useAdminKnowledgePointsOwnersFilters'
import { FiltersContextValue } from '@/context/filters/types'

export const FiltersOwnerHeader: React.FC<FiltersContextValue> = (props) => {
  const filterData = useAdminKnowledgePointsOwnersFilters()
  return (
    <FiltersHeader
      filtersData={filterData}
      filtersDefinition={FILTERS_DEFINITION[TABS_IDS.KP_OWNERS] ?? []}
      headerComponent={<AssignOwnerAction />}
      {...props}
    />
  )
}
