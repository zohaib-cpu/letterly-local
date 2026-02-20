import { useFormContext } from 'react-hook-form'
import { useEffect, useMemo } from 'react'
import { FORM_FIELD } from '../../shared/consts'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useOrganization } from '@/hooks/useOrganization'
import { useInfiniteAdminFiltersClasses } from '@/services/infiniteQuery/useInfiniteAdminFiltersClasses'

export const useClassesFromSelector = () => {
  const { resetField } = useFormContext()
  const { organization } = useOrganization()
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteAdminFiltersClasses([
      organization,
      {
        take: 10,
        ...searchParams
      },
      {}
    ])

  const handleClassChange = () => {
    resetField(FORM_FIELD.FROM_LESSON, { defaultValue: null })
    resetField(FORM_FIELD.FROM_ASSIGNMENT, { defaultValue: null })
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
