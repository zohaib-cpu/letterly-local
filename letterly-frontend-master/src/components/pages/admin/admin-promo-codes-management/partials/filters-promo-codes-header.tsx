'use client'

import React from 'react'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { useFiltersContext } from '@/context/filters/filters-provider'
import { FILTERS_DEFINITION } from '../consts'
import { useAdminPromoCodesFilters } from '../hooks/useAdminPromoCodesFilters'
import { AddPromoCode } from './promo-codes-dialog/add-promo-code'

export const FiltersPromoCodesHeader: React.FC = () => {
  const filtersContext = useFiltersContext()
  const filtersData = useAdminPromoCodesFilters()

  return (
    <FiltersHeader
      filtersDefinition={FILTERS_DEFINITION}
      filtersData={filtersData}
      searchPlaceholder="Search promo codes..."
      headerComponent={<AddPromoCode />}
      {...filtersContext}
    />
  )
}
