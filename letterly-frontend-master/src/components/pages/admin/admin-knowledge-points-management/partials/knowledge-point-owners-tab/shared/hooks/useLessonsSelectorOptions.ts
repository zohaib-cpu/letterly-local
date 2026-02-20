import { useEffect, useMemo } from 'react'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useOrganization } from '@/hooks/useOrganization'
import { useInfiniteAdminFiltersLessons } from '@/services/infiniteQuery/useInfiniteAdminFiltersLessons'

export const useLessonsSelectorOptions = () => {
  const { organization } = useOrganization()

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

  const allLessons = useMemo(() => {
    if (!data?.pages) return []
    return data.pages.flatMap((page) => page.lessonsSelectOptions)
  }, [data?.pages])

  return {
    data: allLessons,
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
