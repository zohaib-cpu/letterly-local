import { useEffect, useMemo } from 'react'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useInfiniteSupportedLanguages } from '@/services/infiniteQuery/useInfiniteSupportedLanguages'

export const useSupportedLanguagesSelectorOptions = () => {
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteSupportedLanguages([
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

  const allSupportedLanguages = useMemo(() => {
    if (!data?.pages) return []
    return data.pages.flatMap((page) => page.selectOptions)
  }, [data?.pages])

  return {
    data: allSupportedLanguages,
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
