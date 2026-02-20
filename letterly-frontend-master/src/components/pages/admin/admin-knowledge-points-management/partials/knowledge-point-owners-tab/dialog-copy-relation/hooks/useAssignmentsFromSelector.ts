import { useEffect, useMemo } from 'react'
import { useOrganization } from '@/hooks/useOrganization'
import { useInfiniteSelectOptions } from '@/hooks/useInfiniteSelectOptions'
import { useFormContext } from 'react-hook-form'
import { FORM_FIELD } from '../../shared/consts'
import { useInfiniteAdminFiltersAssignments } from '@/services/infiniteQuery/useInfiniteAdminFiltersAssignments'

export const useAssignmentsFromSelector = () => {
  const { organization } = useOrganization()
  const { watch } = useFormContext()
  const { searchParams, isInitialLoad, setIsInitialLoad, handleSearch } = useInfiniteSelectOptions()

  const selectedClass = watch(FORM_FIELD.FROM_CLASS)
  const selectedLesson = watch(FORM_FIELD.FROM_LESSON)

  const { data, fetchNextPage, hasNextPage, isLoading, isFetching, isError, error } =
    useInfiniteAdminFiltersAssignments(
      [
        organization,
        {
          take: 10,
          ...(selectedClass
            ? {
                classId: selectedClass.value
              }
            : {}),
          ...(selectedLesson
            ? {
                lessonId: selectedLesson.value
              }
            : {}),
          ...searchParams
        },
        {}
      ],
      {
        enabled: !!selectedLesson
      }
    )

  useEffect(() => {
    if (data && isInitialLoad) {
      setIsInitialLoad(false)
    }
  }, [data, isInitialLoad, setIsInitialLoad])

  const allAssignments = useMemo(() => {
    if (!data?.pages) return []
    return data.pages.flatMap((page) => page.assignmentsSelectOptions)
  }, [data?.pages])

  return {
    data: allAssignments,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetching,
    isError,
    error,
    isInitialLoad,
    handleSearch,
    selectedLesson
  }
}
