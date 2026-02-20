import { useFormContext } from 'react-hook-form'
import { useEffect, useMemo } from 'react'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useInfiniteCities } from '@/services/infiniteQuery/useInfiniteCities'
import { FORM_FIELD } from '../../../consts'

export const useCitySelector = () => {
  const { watch } = useFormContext()
  const currentCountry = watch(FORM_FIELD.COUNTRY)
  const stateProvince = watch(FORM_FIELD.STATE_PROVINCE)

  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteCities(
      [
        currentCountry?.id,
        stateProvince?.id,
        {
          take: 50,
          ...searchParams
        },
        {}
      ],
      {
        enabled: !!stateProvince?.id && !!currentCountry?.id
      }
    )

  useEffect(() => {
    if (data && isInitialLoad) {
      setIsInitialLoad(false)
    }
  }, [data, isInitialLoad, setIsInitialLoad])

  const allCities = useMemo(() => {
    if (!data?.pages) return []
    return data.pages.flatMap((page) => page.citySelectOptions)
  }, [data?.pages])

  return {
    stateProvince,
    data: allCities,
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
