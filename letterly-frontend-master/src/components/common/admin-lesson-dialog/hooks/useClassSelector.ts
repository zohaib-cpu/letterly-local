import { useEffect, useMemo } from 'react'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useInfiniteClasses } from '@/services/infiniteQuery/useInfiniteClasses'
import { useOrganization } from '@/hooks/useOrganization'
import { Option } from '@/components/common/form/components/form-select'

interface PrefillClass {
  id: number
  className: string
}

export const useClassSelector = (prefillClass?: PrefillClass) => {
  const { organization } = useOrganization()
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteClasses([
      organization,
      {
        take: 100,
        ...searchParams
      },
      {}
    ])

  useEffect(() => {
    if (data && isInitialLoad) {
      setIsInitialLoad(false)
    }
  }, [data, isInitialLoad, setIsInitialLoad])

  const allClasses = useMemo<Option<number>[]>(() => {
    if (!data?.pages) return []
    const classes = data.pages.flatMap((page) => page.classesSelectOptions)

    // Add prefill class if provided and not already in the list
    if (prefillClass) {
      const exists = classes.some((c) => c.id === prefillClass.id)
      if (!exists) {
        return [
          {
            id: prefillClass.id,
            value: prefillClass.id,
            label: prefillClass.className
          },
          ...classes
        ]
      }
    }

    return classes
  }, [data?.pages, prefillClass])

  return {
    data: allClasses,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetching,
    isError,
    error,
    isInitialLoad,
    handleSearch
  }
}
