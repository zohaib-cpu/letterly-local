import { useFormContext } from 'react-hook-form'
import { useEffect, useMemo } from 'react'
import { useInfinitePostalCodes } from '@/services/infiniteQuery/useInfinitePostalCodes'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { FORM_FIELD } from '../../../consts'

export const usePostalCodeSelector = () => {
  const { watch } = useFormContext()
  const currentCountry = watch(FORM_FIELD.COUNTRY)
  const stateProvince = watch(FORM_FIELD.STATE_PROVINCE)

  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfinitePostalCodes(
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

  const allPostalCodes = useMemo(() => {
    if (!data?.pages) return []
    return data.pages.flatMap((page) => page.postalCodeSelectOptions)
  }, [data?.pages])

  return {
    stateProvince,
    data: allPostalCodes,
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
