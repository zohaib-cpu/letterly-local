import React from 'react'
import { FetchNextPageOptions, InfiniteQueryObserverResult } from '@tanstack/react-query'
import { FilterActions } from '@/context/filters/types'

export type FilterType =
  | 'datePicker'
  | 'dateRange'
  | 'discount'
  | 'checkbox'
  | 'boolean'
  | 'text'
  | 'multiselect'
  | 'select'

export interface FilterGroupConfig {
  name: string
  order: number
  className?: string
}

export interface FilterDefinition {
  id: string
  type: FilterType
  group?: Record<string, number>
  width?: 'w-full' | 'w-1/2' | 'w-1/3'
  label?: string
  placeholder?: string
  customClassName?: string
}

export type FilterDateRange = {
  from?: Date
  to?: Date
}

type QueryData = {
  data: any
  isError?: boolean
  error?: unknown
  handleSearch?: (value: string) => void
  isPending?: boolean
  isInitialLoad?: boolean
  isLoading?: boolean
  isFetching?: boolean
  fetchNextPage?: (options?: FetchNextPageOptions) => Promise<InfiniteQueryObserverResult<any, any>>
  hasNextPage?: boolean
}

export type FilterData = Record<string, QueryData>

export interface FiltersContentProps
  extends Pick<FilterActions, 'setFilterValues' | 'resetFilters'> {
  filtersDefinition: readonly FilterDefinition[]
  filtersData: FilterData
  groupsConfig?: FilterGroupConfig[]
  className?: string
  filterValues: Record<string, any>
}

export interface FiltersPanelProps extends FiltersContentProps {
  onClose?: () => void
}

export interface BaseFilterProps {
  filter: FilterDefinition
  filtersData: Record<string, QueryData>
  pendingFilters: Record<string, any>
  setPendingFilters: React.Dispatch<React.SetStateAction<Record<string, any>>>
  className?: string
}
