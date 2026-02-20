import React, { useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/utils/cn'
import {
  FilterDefinition,
  FilterGroupConfig,
  FiltersPanelProps
} from '@/components/common/filters/types'
import { TextFilter } from '@/components/common/filters/partials/filter-components/text-filter'
import { DateRangeFilter } from '@/components/common/filters/partials/filter-components/date-range-filter'
import { BooleanFilter } from '@/components/common/filters/partials/filter-components/boolean-filter'
import { CheckboxFilter } from '@/components/common/filters/partials/filter-components/checkbox-filter'
import { MultiselectFilter } from '@/components/common/filters/partials/filter-components/multiselect-filter'
import { SelectFilter } from '@/components/common/filters/partials/filter-components/select-filter'
import { useAdminStudentsFilters } from '../hooks/useAdminStudentsFilters'

export const FiltersStudentsPanel: React.FC<FiltersPanelProps> = (props) => {
  const {
    filtersDefinition,
    groupsConfig,
    className,
    onClose,
    setFilterValues,
    resetFilters,
    filterValues
  } = props

  const [pendingFilters, setPendingFilters] = useState<Record<string, any>>(filterValues)

  const filtersData = useAdminStudentsFilters(pendingFilters)

  const handleApply = useCallback(() => {
    setFilterValues(pendingFilters)
    onClose?.()
  }, [pendingFilters, setFilterValues, onClose])

  const handleReset = useCallback(() => {
    setPendingFilters({})
    resetFilters()
  }, [resetFilters])

  const getColSpanClass = (width?: string) => {
    switch (width) {
      case 'w-full':
        return 'col-span-full'
      case 'w-1/2':
        return 'col-span-6'
      case 'w-1/3':
        return 'col-span-4'
      default:
        return 'col-span-3'
    }
  }

  const groupFilters = () => {
    const groupConfigMap = new Map<string, FilterGroupConfig>()
    groupsConfig?.forEach((config) => {
      groupConfigMap.set(config.name, config)
    })

    const groups: Record<
      string,
      {
        filters: FilterDefinition[]
        orders: Record<string, number>
        config?: FilterGroupConfig
      }
    > = {}

    filtersDefinition.forEach((filter) => {
      if (!filter.group) {
        const defaultGroup = 'default'
        if (!groups[defaultGroup]) {
          groups[defaultGroup] = {
            filters: [],
            orders: {},
            config: groupConfigMap.get(defaultGroup) || {
              name: defaultGroup,
              order: 999
            }
          }
        }
        groups[defaultGroup].filters.push(filter)
        return
      }

      const groupName = Object.keys(filter.group)[0]
      const itemOrder = filter.group[groupName]

      if (!groups[groupName]) {
        groups[groupName] = {
          filters: [],
          orders: {},
          config: groupConfigMap.get(groupName)
        }
      }

      groups[groupName].filters.push(filter)
      groups[groupName].orders[filter.id] = itemOrder
    })

    Object.keys(groups).forEach((groupName) => {
      groups[groupName].filters.sort((a, b) => {
        const orderA = groups[groupName].orders[a.id] || 999
        const orderB = groups[groupName].orders[b.id] || 999
        return orderA - orderB
      })
    })

    return Object.keys(groups)
      .map((groupName) => ({
        name: groupName,
        filters: groups[groupName].filters,
        config: groups[groupName].config
      }))
      .sort((a, b) => {
        if (a.config?.order !== undefined && b.config?.order !== undefined) {
          return a.config.order - b.config.order
        }
        if (a.config?.order !== undefined) return -1
        if (b.config?.order !== undefined) return 1
        return a.name.localeCompare(b.name)
      })
  }

  const renderFilter = (filter: FilterDefinition) => {
    const colSpanClass = getColSpanClass(filter.width)

    const baseProps = {
      key: filter.id,
      filter,
      filtersData,
      pendingFilters,
      setPendingFilters,
      className: cn('space-y-2', filter.customClassName)
    }

    const filterComponent = (() => {
      switch (filter.type) {
        case 'text':
          return <TextFilter {...baseProps} />
        case 'dateRange':
          return <DateRangeFilter {...baseProps} key={baseProps.key} />
        case 'checkbox':
          return <CheckboxFilter {...baseProps} key={baseProps.key} />
        case 'boolean':
          return <BooleanFilter {...baseProps} key={baseProps.key} />
        case 'multiselect':
          return <MultiselectFilter {...baseProps} key={baseProps.key} />
        case 'select':
          return <SelectFilter {...baseProps} key={baseProps.key} />
        default:
          return null
      }
    })()

    return (
      <div key={filter.id} className={colSpanClass}>
        {filterComponent}
      </div>
    )
  }

  const groupedFilters = groupFilters()

  return (
    <div className={cn('bg-white p-6 rounded-lg space-y-6 border', className)}>
      {groupedFilters.map((group, index) => (
        <React.Fragment key={group.name}>
          <div
            className={cn(
              'grid grid-cols-4 md:grid-cols-4 lg:grid-cols-12 gap-6',
              group.config?.className
            )}
          >
            {group.filters.map((filter) => renderFilter(filter))}
          </div>
          {index < groupedFilters.length - 1 && <Separator />}
        </React.Fragment>
      ))}

      <div className="flex justify-end space-x-4 mt-6">
        <Button variant="outlined" onClick={handleReset}>
          Reset
        </Button>
        <Button onClick={handleApply}>Apply Filters</Button>
      </div>
    </div>
  )
}
