import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useEffect, useMemo } from 'react'
import { useInfiniteAdminFiltersKnowledgePointsClassifications } from '@/services/infiniteQuery/useInfiniteAdminFiltersKnowledgePointsClassifications'

export const useFiltersKnowledgePointsClassifications = (organization: string) => {
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteAdminFiltersKnowledgePointsClassifications([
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
    return data.pages.flatMap((page) => page.selectOptions)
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
