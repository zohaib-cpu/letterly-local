import { useFormContext } from 'react-hook-form'
import { useEffect, useMemo } from 'react'
import { FORM_FIELD } from '../consts'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useInfiniteClasses } from '@/services/infiniteQuery/useInfiniteClasses'
import { useOrganization } from '@/hooks/useOrganization'

export const useClassSelector = (onClassChange: (value: number) => void) => {
  const { resetField } = useFormContext()
  const { organization } = useOrganization()
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteClasses([
      organization,
      {
        take: 50,
        ...searchParams
      },
      {}
    ])

  const handleClassChange = (value: any) => {
    onClassChange(Number(value?.id))
    resetField(FORM_FIELD.CLASS_TOPIC, { defaultValue: null })
  }

  useEffect(() => {
    if (data && isInitialLoad) {
      setIsInitialLoad(false)
    }
  }, [data, isInitialLoad, setIsInitialLoad])

  const allClasses = useMemo(() => {
    if (!data?.pages) return []
    return data.pages.flatMap((page) => page.classesSelectOptions)
  }, [data?.pages])

  return {
    data: allClasses,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetching,
    isError,
    error,
    isInitialLoad,
    handleSearch,
    handleClassChange
  }
}
