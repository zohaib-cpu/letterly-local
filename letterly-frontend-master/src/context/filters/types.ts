export type FilterValue = string | number | boolean | string[] | Record<string, unknown> | Date
export type FilterValues = Record<string, FilterValue>

export interface FilterState {
  search?: string
  page: number
  filterValues: FilterValues
  totalRecords?: number
}

export type RouterActionType = 'push' | 'replace'
export type SetQueryParamFn<T> = (
  value: T,
  type?: RouterActionType,
  immediately?: boolean
) => Promise<void> | Promise<Promise<void>>

export interface FilterActions {
  setSearch: SetQueryParamFn<string | undefined>
  setPage: SetQueryParamFn<number | undefined>
  setFilterValues: SetQueryParamFn<FilterValues>
  setTotalRecords: (total: number) => void
  resetFilters: (localIgnoredParams?: string[]) => Promise<void>
}

export interface FiltersContextValue extends FilterState, FilterActions {
  take: number
}

export interface FilterOptions {
  searchName?: string
  pageName?: string
  takeName?: string
}
