import { useFormContext } from 'react-hook-form'
import { useEffect, useMemo } from 'react'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useInfiniteState } from '@/services/infiniteQuery/useInfiniteState'
import { FORM_FIELD } from '../../../consts'

export const useStateProvinceSelector = () => {
  const { watch, setValue } = useFormContext()
  const currentCountry = watch(FORM_FIELD.COUNTRY)

  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteState(
      [
        currentCountry?.id,
        {
          take: 50,
          ...searchParams
        },
        {}
      ],
      {
        enabled: !!currentCountry?.id
      }
    )

  const handleStateProvinceChange = () => {
    setValue(FORM_FIELD.CITY, null)
    setValue(FORM_FIELD.POSTAL_CODE, null)
  }

  useEffect(() => {
    if (data && isInitialLoad) {
      setIsInitialLoad(false)
    }
  }, [data, isInitialLoad, setIsInitialLoad])

  const allStates = useMemo(() => {
    if (!data?.pages) return []
    return data.pages.flatMap((page) => page.stateSelectOptions)
  }, [data?.pages])

  return {
    currentCountry,
    stateData: allStates,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetching,
    isError,
    error,
    isInitialLoad,
    handleSearch,
    handleStateProvinceChange
  }
}
