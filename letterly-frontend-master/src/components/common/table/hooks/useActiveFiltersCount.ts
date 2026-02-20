import { Table } from '@tanstack/table-core'

export const useActiveFiltersCount = <T>(table: Table<T>) => {
  const { columnFilters } = table.getState()

  const activeFilters = columnFilters.reduce((count, filter) => {
    const value = filter.value

    if (Array.isArray(value)) {
      return count + (value.length > 0 ? value.length : 0)
    } else if (typeof value === 'string') {
      return count + (value.trim() !== '' ? 1 : 0)
    } else if (value !== undefined && value !== null) {
      return count + 1
    }

    return count
  }, 0)

  return activeFilters
}
