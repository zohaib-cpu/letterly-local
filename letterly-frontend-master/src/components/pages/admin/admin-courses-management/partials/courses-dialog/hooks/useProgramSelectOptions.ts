import { useEffect, useMemo } from 'react'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useInfiniteAdminPrograms } from '@/services/infiniteQuery/useInfiniteAdminPrograms'
import { useOrganization } from '@/hooks/useOrganization'

export const useProgramSelectorOptions = () => {
  const { organization } = useOrganization()
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteAdminPrograms([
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

  const allPrograms = useMemo(() => {
    if (!data?.pages) return []
    return data.pages.flatMap((page) => page.programsSelectOptions)
  }, [data?.pages])

  return {
    data: allPrograms,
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
