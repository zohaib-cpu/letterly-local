import { useEffect, useMemo } from 'react'
import { useOrganization } from '@/hooks/useOrganization'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useInfiniteAvailableUserClasses } from '@/services/infiniteQuery/useInfiniteAvailableUserClasses'

export const useAvailableClassesSelector = (studentId: number) => {
  const { organization } = useOrganization()
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteAvailableUserClasses([
      studentId,
      organization,
      {
        take: 50,
        ...searchParams
      },
      {}
    ])

  useEffect(() => {
    if (data && isInitialLoad) {
      setIsInitialLoad(false)
    }
  }, [data, isInitialLoad, setIsInitialLoad])

  const allAvailableClasses = useMemo(() => {
    if (!data?.pages) return []
    return data.pages.flatMap((page) => page.availableClassesSelectOptions)
  }, [data?.pages])

  return {
    data: allAvailableClasses,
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
