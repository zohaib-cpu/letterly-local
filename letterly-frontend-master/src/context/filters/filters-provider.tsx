'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import React, {
  createContext,
  useContext,
  useMemo,
  useCallback,
  useState,
  useEffect,
  PropsWithChildren
} from 'react'
import { useDebouncedCallback } from '@/hooks/useDebouncesCallback'
import { urlUtils } from '@/context/filters/utils'
import { FILTER_CONFIG } from '@/context/filters/consts'
import {
  FilterOptions,
  FiltersContextValue,
  FilterState,
  FilterValues,
  RouterActionType,
  SetQueryParamFn
} from '@/context/filters/types'

const FiltersContext = createContext<FiltersContextValue | undefined>(undefined)
export const FiltersProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [state, setState] = useState<FilterState>(() => ({
    search: searchParams.get(FILTER_CONFIG.params.search) ?? undefined,
    page: Number(searchParams.get(FILTER_CONFIG.params.page)) || FILTER_CONFIG.defaults.page,
    filterValues: urlUtils.parseFiltersFromSearchParams(
      searchParams,
      FILTER_CONFIG.excluded.initial
    ),
    totalRecords: undefined
  }))

  const updateQueryParam = useCallback(
    (params: Record<string, any>, type: RouterActionType = 'replace') => {
      urlUtils.updateUrl(searchParams, params, router, type)
    },
    [router, searchParams]
  )

  const setPage = useCallback(
    async (value: number | undefined, type: RouterActionType = 'replace', immediately = true) => {
      const newPage = value ?? FILTER_CONFIG.defaults.page

      setState((prev) => ({
        ...prev,
        page: newPage
      }))

      if (immediately) {
        updateQueryParam({ [FILTER_CONFIG.params.page]: newPage }, type)
      }
    },
    [updateQueryParam]
  )

  const setSearch: SetQueryParamFn<string | undefined> = useDebouncedCallback(
    (value: string | undefined, type: RouterActionType = 'replace', immediately = true) => {
      const validatedValue =
        value && value.length >= FILTER_CONFIG.defaults.minSearchLength ? value : undefined

      setState((prev) => ({
        ...prev,
        search: validatedValue,
        page: FILTER_CONFIG.defaults.page
      }))

      if (immediately) {
        updateQueryParam(
          {
            [FILTER_CONFIG.params.search]: validatedValue,
            [FILTER_CONFIG.params.page]: FILTER_CONFIG.defaults.page
          },
          type
        )
      }

      return Promise.resolve()
    },
    500
  )

  const setFilterValues = useCallback(
    async (values: FilterValues, type: RouterActionType = 'replace', immediately = true) => {
      setState((prev) => ({
        ...prev,
        filterValues: values,
        page: FILTER_CONFIG.defaults.page
      }))

      if (immediately) {
        updateQueryParam(
          {
            ...values,
            [FILTER_CONFIG.params.page]: FILTER_CONFIG.defaults.page
          },
          type
        )
      }
    },
    [updateQueryParam]
  )

  const setTotalRecords = useCallback((total: number) => {
    setState((prev) => ({
      ...prev,
      totalRecords: total
    }))
  }, [])

  const [isResetting, setIsResetting] = useState(false)

  const resetFilters = useCallback(
    async (ignoredParams: string[] = []) => {
      if (isResetting) return

      setIsResetting(true)

      try {
        setState((prev) => ({
          ...prev,
          filterValues: {},
          page: FILTER_CONFIG.defaults.page
        }))

        const searchValue = searchParams.get(FILTER_CONFIG.params.search)

        const newSearchParams = new URLSearchParams()

        const excludedFromReset = [...FILTER_CONFIG.excluded.reset, ...ignoredParams]
        excludedFromReset.forEach((param) => {
          if (param !== FILTER_CONFIG.params.search && param !== FILTER_CONFIG.params.page) {
            const value = searchParams.get(param)
            if (value) {
              newSearchParams.set(param, value)
            }
          }
        })

        newSearchParams.set(FILTER_CONFIG.params.page, FILTER_CONFIG.defaults.page.toString())

        if (searchValue) {
          newSearchParams.set(FILTER_CONFIG.params.search, searchValue)
        }

        const newPath = `${window.location.pathname}${
          newSearchParams.toString() ? `?${newSearchParams.toString()}` : ''
        }`

        await router.replace(newPath, { scroll: false })
      } finally {
        setIsResetting(false)
      }
    },
    [router, searchParams, isResetting]
  )
  useEffect(() => {
    setState((prev) => ({
      ...prev,
      search: searchParams.get(FILTER_CONFIG.params.search) ?? undefined,
      page: Number(searchParams.get(FILTER_CONFIG.params.page)) || FILTER_CONFIG.defaults.page,
      filterValues: urlUtils.parseFiltersFromSearchParams(
        searchParams,
        FILTER_CONFIG.excluded.initial
      ),
      totalRecords: prev.totalRecords
    }))
  }, [searchParams])

  const contextValue = useMemo<FiltersContextValue>(
    () => ({
      ...state,
      setSearch,
      setPage,
      setFilterValues,
      resetFilters,
      setTotalRecords,
      take: FILTER_CONFIG.defaults.take
    }),
    [state, setSearch, setPage, setFilterValues, resetFilters, setTotalRecords]
  )

  return <FiltersContext.Provider value={contextValue}>{children}</FiltersContext.Provider>
}

interface UseFiltersContextProps extends FilterOptions {
  defaultSearch?: string
  defaultPage?: number
  ignoredParams?: string[]
  defaultTake?: number
  defaultFilters?: FilterValues
}

export const useFiltersContext = (props: Partial<UseFiltersContextProps> = {}) => {
  const context = useContext(FiltersContext)

  if (!context) {
    throw new Error('useFiltersContext must be used within FiltersProvider')
  }

  const {
    defaultSearch,
    defaultPage = FILTER_CONFIG.defaults.page,
    defaultTake = FILTER_CONFIG.defaults.take,
    ignoredParams = []
  } = props

  const createDefaultToUndefinedMapper = <T,>(
    setter: SetQueryParamFn<T | undefined>,
    defaultValue: T | undefined
  ) => {
    return (value: T | undefined, type?: RouterActionType, immediately?: boolean) => {
      return setter(value === defaultValue ? undefined : value, type, immediately)
    }
  }

  const filteredValues = useMemo(() => {
    const filtered = { ...context.filterValues }

    ignoredParams.forEach((param) => {
      delete filtered[param]
    })

    return filtered
  }, [context.filterValues, ignoredParams])

  const wrappedResetFilters = useCallback(() => {
    return context.resetFilters(ignoredParams)
  }, [context.resetFilters, ignoredParams])

  return {
    ...context,
    setSearch: createDefaultToUndefinedMapper(context.setSearch, defaultSearch),
    setPage: createDefaultToUndefinedMapper(context.setPage, defaultPage),
    take: defaultTake,
    filterValues: filteredValues,
    resetFilters: wrappedResetFilters
  }
}
