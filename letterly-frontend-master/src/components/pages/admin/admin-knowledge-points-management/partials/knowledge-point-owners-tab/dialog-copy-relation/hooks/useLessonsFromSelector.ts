import { useEffect, useMemo } from 'react'
import { useOrganization } from '@/hooks/useOrganization'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useInfiniteAdminFiltersLessons } from '@/services/infiniteQuery/useInfiniteAdminFiltersLessons'
import { useFormContext } from 'react-hook-form'
import { FORM_FIELD } from '../../shared/consts'

export const useLessonsFromSelector = () => {
  const { organization } = useOrganization()
  const { watch, resetField } = useFormContext()
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const selectedClass = watch(FORM_FIELD.FROM_CLASS)

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteAdminFiltersLessons(
      [
        organization,
        {
          take: 10,
          ...(selectedClass
            ? {
                classId: selectedClass.value
              }
            : {}),
          ...searchParams
        },
        {}
      ],
      {
        enabled: !!selectedClass
      }
    )

  const handleLessonChange = () => {
    resetField(FORM_FIELD.FROM_ASSIGNMENT, { defaultValue: null })
  }

  useEffect(() => {
    if (data && isInitialLoad) {
      setIsInitialLoad(false)
    }
  }, [data, isInitialLoad, setIsInitialLoad])

  const allLessons = useMemo(() => {
    if (!data?.pages) return []
    return data.pages.flatMap((page) => page.lessonsSelectOptions)
  }, [data?.pages])

  return {
    data: allLessons,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetching,
    isError,
    error,
    isInitialLoad,
    handleSearch,
    handleLessonChange,
    selectedClass
  }
}
