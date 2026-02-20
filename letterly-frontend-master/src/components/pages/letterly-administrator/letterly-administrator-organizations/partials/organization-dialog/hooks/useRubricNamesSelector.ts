import { useEffect, useMemo } from 'react'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useInfiniteLetterlyAdministratorOrganizationsRubricNames } from '@/services/infiniteQuery/useInfiniteLetterlyAdministratorOrganizationsRubricNames'

export const useRubricNamesSelector = () => {
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteLetterlyAdministratorOrganizationsRubricNames([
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

  const allRubricNamesOptions = useMemo(() => {
    if (!data?.pages) return []
    return data.pages.flatMap((page) => page.rubricNamesSelectOptions)
  }, [data?.pages])

  return {
    data: allRubricNamesOptions,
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
