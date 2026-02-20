import { useEffect, useMemo } from 'react'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useInfiniteLetterlyAdministratorOrganizations } from '@/services/infiniteQuery/useInfiniteLetterlyAdministratorOrganizations'

export const useCloneOrganizationSelector = () => {
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteLetterlyAdministratorOrganizations([
      {
        take: 10,
        ...searchParams,
        isTemplate: true
      },
      {}
    ])

  useEffect(() => {
    if (data && isInitialLoad) {
      setIsInitialLoad(false)
    }
  }, [data, isInitialLoad, setIsInitialLoad])

  const allOrganizations = useMemo(() => {
    if (!data?.pages) return []
    return data.pages.flatMap((page) => page.organizationOptionsIds)
  }, [data?.pages])

  return {
    data: allOrganizations,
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
