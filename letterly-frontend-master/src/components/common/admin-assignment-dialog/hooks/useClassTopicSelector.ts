import { useEffect, useMemo } from 'react'
import { useOrganization } from '@/hooks/useOrganization'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useInfiniteClassTopics } from '@/services/infiniteQuery/useInfiniteClassTopics'

export const useClassTopicSelector = (selectedClass?: number) => {
  const { organization } = useOrganization()
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteClassTopics(
      [
        organization,
        selectedClass!,
        {
          take: 50,
          ...searchParams
        },
        {}
      ],
      {
        enabled: !!selectedClass
      }
    )

  useEffect(() => {
    if (data && isInitialLoad) {
      setIsInitialLoad(false)
    }
  }, [data, isInitialLoad, setIsInitialLoad])

  const allClassTopics = useMemo(() => {
    if (!data?.pages) return []
    return data.pages.flatMap((page) => page.classTopicsSelectOptions)
  }, [data?.pages])

  return {
    data: allClassTopics,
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
