import { useEffect, useMemo } from 'react'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useOrganization } from '@/hooks/useOrganization'
import { useInfiniteKnowledgePointsGlobal } from '@/services/infiniteQuery/useInfiniteKnowledgePointsGlobal'
import { OptionGroup } from '@/components/common/form/components/form-select'

export const useKnowledgePointSelectorOptions = () => {
  const { organization } = useOrganization()

  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteKnowledgePointsGlobal([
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

  const allKnowledgePoints = useMemo(() => {
    if (!data?.pages) return { groups: [], options: [] }

    // each request can return the same groups - so we need to make them unique
    const uniqueGroups = data.pages
      .flatMap((page) => page.knowledgePointsSelectGroups)
      .reduce<Record<string | number, OptionGroup>>((acc, group) => {
        acc[group.id] = group
        return acc
      }, {})

    const options = data.pages.flatMap((page) => page.knowledgePointsSelectOptions)

    return {
      groups: Object.values(uniqueGroups),
      options
    }
  }, [data?.pages])

  return {
    data: allKnowledgePoints,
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
