import { useEffect, useMemo } from 'react'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useOrganization } from '@/hooks/useOrganization'
import { useInfiniteAdminCourses } from '@/services/infiniteQuery/useInfiniteAdminCourses'

/**
 * Hook to fetch courses for admin class dialog.
 * Uses admin API to ensure all courses (including inactive) are available.
 */
export const useCourseSelectorOptions = () => {
  const { organization } = useOrganization()

  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteAdminCourses([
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

  const allCourses = useMemo(() => {
    if (!data?.pages) return []
    return data.pages.flatMap((page) => page.coursesSelectOptions)
  }, [data?.pages])

  return {
    data: allCourses,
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
