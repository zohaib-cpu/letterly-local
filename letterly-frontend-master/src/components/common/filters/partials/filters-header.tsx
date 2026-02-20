import React from 'react'
import { InputText } from '@/components/common/form/components/form-text'
import { cn } from '@/utils/cn'
import { FiltersContent, FiltersLayoutProvider, FiltersTrigger } from 'components/common/filters'
import { FilterData, FilterDefinition, FilterGroupConfig } from '@/components/common/filters/types'
import { FiltersCalendarContent } from '@/components/common/filters/partials/filters-calendar-content'
import { FiltersCalendarTrigger } from '@/components/common/filters/partials/filters-calendar-trigger'
import { FiltersContextValue } from '@/context/filters/types'
import { Button } from 'components/ui/button'
import { RefreshCw } from 'lucide-react'

export interface FilterRefactorHeader extends FiltersContextValue {
  filtersDefinition: readonly FilterDefinition[]
  filtersData: FilterData
  groupConfig?: FilterGroupConfig[]
  header?: string
  headerComponent?: React.ReactNode
  calendarComponent?: React.ReactNode
  searchPlaceholder?: string
  isSearchVisible?: boolean
  isFiltersVisible?: boolean
  onRefresh?: () => void | Promise<void>
  isRefreshing?: boolean
}

export const FiltersHeader: React.FC<FilterRefactorHeader> = (props) => {
  const {
    headerComponent,
    filtersData,
    filtersDefinition,
    groupConfig,
    header,
    filterValues,
    setFilterValues,
    search,
    setSearch,
    resetFilters,
    searchPlaceholder,
    calendarComponent,
    isSearchVisible = true,
    isFiltersVisible = true,
    onRefresh,
    isRefreshing
  } = props

  const [refreshStatus, setRefreshStatus] = React.useState('')
  const prevRefreshing = React.useRef(isRefreshing)

  // Announce completion when refresh finishes
  React.useEffect(() => {
    if (prevRefreshing.current && !isRefreshing) {
      setRefreshStatus('Data refresh completed')
      // Clear the message after a short delay
      const timer = setTimeout(() => setRefreshStatus(''), 1000)
      prevRefreshing.current = isRefreshing
      return () => clearTimeout(timer)
    } else if (isRefreshing) {
      setRefreshStatus('Data is being refreshed, please wait')
    }
    prevRefreshing.current = isRefreshing
    return undefined
  }, [isRefreshing])

  return (
    <FiltersLayoutProvider className="w-full space-y-4">
      {/* Screen reader live region for refresh status announcements */}
      <div
        id="refresh-status"
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
        role="status"
      >
        {refreshStatus}
      </div>
      <div className="flex flex-row justify-between items-center ">
        {header && <h1 className="text-3xl font-medium">{header}</h1>}
        <div
          className={cn('flex items-center justify-end gap-x-2', {
            'w-full': !header
          })}
        >
          {isSearchVisible && (
            <InputText
              placeholder={searchPlaceholder ?? 'Search...'}
              defaultValue={search}
              variant="search"
              onChange={(e) => setSearch(e.target.value)}
            />
          )}
          {isFiltersVisible && <FiltersTrigger filtersValues={filterValues} />}
          {calendarComponent && <FiltersCalendarTrigger />}
          {onRefresh && (
            <Button
              variant="outlined"
              onClick={onRefresh}
              disabled={!!isRefreshing}
              aria-label={isRefreshing ? 'Refreshing data, please wait' : 'Refresh data'}
              aria-describedby="refresh-status"
            >
              <RefreshCw
                className={cn('mr-2 h-4 w-4', {
                  'animate-spin': isRefreshing
                })}
                aria-hidden="true"
              />
              {isRefreshing ? 'Refreshing' : 'Refresh'}
            </Button>
          )}
          {headerComponent}
        </div>
      </div>
      {isFiltersVisible && (
        <FiltersContent
          filtersDefinition={filtersDefinition}
          filtersData={filtersData}
          groupsConfig={groupConfig}
          filterValues={filterValues}
          setFilterValues={setFilterValues}
          resetFilters={resetFilters}
        />
      )}
      {calendarComponent && <FiltersCalendarContent calendarContent={calendarComponent} />}
    </FiltersLayoutProvider>
  )
}
