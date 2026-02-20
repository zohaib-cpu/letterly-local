import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useInfiniteAdminPrograms } from '@/services/infiniteQuery/useInfiniteAdminPrograms'
import { useEffect, useMemo } from 'react'

export const useFiltersAdminPrograms = (organization: string) => {
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteAdminPrograms([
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
    return data.pages.flatMap((page) => page.programsSelectOptions)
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
