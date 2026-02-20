import { FilterValue, FilterValues, RouterActionType } from '@/context/filters/types'
import { formatPureTimezoneDate } from '@/utils/format-timezone-date'
import { isValid, parseISO } from 'date-fns'

export const urlUtils = {
  /**
   * Parse values from URL Param for appropriate JS type
   */
  parseValue(value: string): FilterValue {
    try {
      if (value.includes('T') && (value.includes('Z') || value.includes('+'))) {
        const parsedDate = parseISO(value)
        if (isValid(parsedDate)) {
          return parsedDate
        }
      }

      return JSON.parse(decodeURIComponent(value))
    } catch {
      return value.includes(',') ? value.split(',') : value
    }
  },

  /**
   * Serializes values for URL format
   */
  serializeValue(value: FilterValue): string | undefined {
    if (value === undefined || value === '') {
      return undefined
    } else if (value instanceof Date) {
      return formatPureTimezoneDate(value)
    } else if (Array.isArray(value) || (typeof value === 'object' && value !== null)) {
      return JSON.stringify(value)
    } else {
      return String(value)
    }
  },

  /**
   * Parse filters from URLSearchParams
   */
  parseFiltersFromSearchParams(
    searchParams: URLSearchParams,
    excludedParams: string[]
  ): FilterValues {
    const filters: FilterValues = {}

    searchParams.forEach((value, key) => {
      if (!excludedParams.includes(key)) {
        filters[key] = this.parseValue(value)
      }
    })

    return filters
  },

  /**
   * Updates URL based on new params
   */
  updateUrl(
    searchParams: URLSearchParams,
    newParams: Record<string, any>,
    router: any,
    actionType: RouterActionType = 'replace'
  ): void {
    const newSearchParams = new URLSearchParams(searchParams.toString())

    Object.entries(newParams).forEach(([key, value]) => {
      const serialized = this.serializeValue(value)

      if (serialized === undefined) {
        newSearchParams.delete(key)
      } else {
        newSearchParams.set(key, serialized)
      }
    })

    const newPath = `${window.location.pathname}${
      newSearchParams.toString() ? `?${newSearchParams.toString()}` : ''
    }`

    router[actionType](newPath, { scroll: false })
  }
}
