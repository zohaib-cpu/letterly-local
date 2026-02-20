import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useEffect, useMemo } from 'react'
import {
  useInfiniteAdminFiltersCoaches,
  AdminFiltersCoachesQueryParams
} from '@/services/infiniteQuery/useInfiniteAdminFiltersCoaches'

type SpecialQueryParams = Pick<AdminFiltersCoachesQueryParams, 'includeNoCoach'>
type FilterParams = { classId?: number[] }

export const useFiltersAdminCoaches = (
  organization: string,
  specialParams?: Partial<SpecialQueryParams> & FilterParams
) => {
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const defaultParams: Partial<SpecialQueryParams> & FilterParams = {}

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteAdminFiltersCoaches([
      organization,
      {
        take: 10,
        ...searchParams,
        ...(specialParams || defaultParams)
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
    return data.pages.flatMap((page) => page.coachesSelectOptions)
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
