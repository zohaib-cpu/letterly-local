import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useEffect, useMemo } from 'react'
import { useInfiniteAdminFiltersLessons } from '@/services/infiniteQuery/useInfiniteAdminFiltersLessons'

export const useFiltersAdminLessons = (organization: string) => {
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteAdminFiltersLessons([
      organization,
      {
        take: 10,
        ...searchParams
      },
      {}
    ])

  useEffect(() => {
    if (data && isInitialLoad) {
      setIsInitialLoad(false)
    }
  }, [data, isInitialLoad, setIsInitialLoad])

  const infiniteData = useMemo(() => {
    if (!data?.pages) return []
    return data.pages.flatMap((page) => page.lessonsSelectOptions)
  }, [data?.pages])

  return {
    infiniteData,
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
