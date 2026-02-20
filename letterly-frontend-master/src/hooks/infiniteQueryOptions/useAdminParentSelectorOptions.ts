import { useEffect, useMemo } from 'react'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useOrganization } from '@/hooks/useOrganization'
import { useInfiniteAdminOrganizationUsers } from '@/services/infiniteQuery/useInfiniteAdminOrganizationUsers'
import { API_USER_TYPE } from '../../data/user-type'

export const useAdminParentSelectorOptions = () => {
  const { organization } = useOrganization()
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteAdminOrganizationUsers([
      organization,
      {
        take: 10,
        userTypeId: API_USER_TYPE.PARENT,
        ...searchParams
      },
      {}
    ])

  useEffect(() => {
    if (data && isInitialLoad) {
      setIsInitialLoad(false)
    }
  }, [data, isInitialLoad, setIsInitialLoad])

  const allParents = useMemo(() => {
    if (!data?.pages) return []
    return data.pages.flatMap((page) => page.parentsSelectOptions)
  }, [data?.pages])

  return {
    data: allParents,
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
