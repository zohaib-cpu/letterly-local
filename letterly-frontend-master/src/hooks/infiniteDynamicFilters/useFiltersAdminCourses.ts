import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useInfiniteAdminCourses } from '@/services/infiniteQuery/useInfiniteAdminCourses'
import { useEffect, useMemo } from 'react'

export const useFiltersAdminCourses = (
  organization: string,
  filters?: { programId?: number[] }
) => {
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteAdminCourses([
      organization,
      {
        take: 10,
        ...searchParams,
        ...(filters?.programId && filters.programId.length > 0
          ? { programId: filters.programId }
          : {})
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
    return data.pages.flatMap((page) => page.coursesSelectOptions)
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
