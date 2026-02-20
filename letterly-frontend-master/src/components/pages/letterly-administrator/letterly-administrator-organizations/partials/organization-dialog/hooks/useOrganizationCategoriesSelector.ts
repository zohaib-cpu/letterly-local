import { useEffect, useMemo } from 'react'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useInfiniteLetterlyAdministratorOrganizationCategories } from '@/services/infiniteQuery/useInfiniteLetterlyAdministratorOrganizationCategories'

export const useOrganizationCategoriesSelector = () => {
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteLetterlyAdministratorOrganizationCategories([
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

  const allCategoriesOptions = useMemo(() => {
    if (!data?.pages) return []
    return data.pages.flatMap((page) => page.categoriesSelectOptions)
  }, [data?.pages])

  return {
    data: allCategoriesOptions,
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
