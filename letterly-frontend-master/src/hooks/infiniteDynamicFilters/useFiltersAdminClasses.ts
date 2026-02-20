import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useInfiniteAdminFiltersClasses } from '@/services/infiniteQuery/useInfiniteAdminFiltersClasses'
import { useEffect, useMemo } from 'react'

export const useFiltersAdminClasses = (organization: string, filters?: { courseId?: number[] }) => {
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteAdminFiltersClasses([
      organization,
      {
        take: 10,
        ...searchParams,
        ...(filters?.courseId && filters.courseId.length > 0 ? { courseId: filters.courseId } : {})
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
    return data.pages.flatMap((page) => page.classesSelectOptions)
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
