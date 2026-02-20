import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FILTERS_DEFINITION } from '@/components/pages/shared/shared-notifications/consts'
import { useNotificationsFilters } from '@/components/pages/shared/shared-notifications/hooks/useNotificationsFilters'
import React from 'react'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { FiltersContextValue } from '@/context/filters/types'

export const FiltersEventsHeader: React.FC<
  {
    showDismissed: boolean
    handleDismissedToggle: (checked: boolean) => void
  } & FiltersContextValue
> = (props) => {
  const { showDismissed, handleDismissedToggle } = props

  const filtersData = useNotificationsFilters()

  return (
    <FiltersHeader
      filtersDefinition={FILTERS_DEFINITION}
      filtersData={filtersData}
      isSearchVisible={false}
      headerComponent={
        <div className="flex gap-4 items-center">
          <Switch
            checked={showDismissed}
            onCheckedChange={handleDismissedToggle}
            id="dismissed-toggleFilters"
          />
          <Label htmlFor="dismissed-toggleFilters" className="text-sm text-gray-500 cursor-pointer">
            Show dismissed
          </Label>
        </div>
      }
      {...props}
    />
  )
}
