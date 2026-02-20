import { useOrganization } from '@/hooks/useOrganization'
import { useFiltersAdminClassesWithProgramCourse } from '@/hooks/infiniteDynamicFilters/useFiltersAdminClassesWithProgramCourse'
import { useMemo } from 'react'

export const useClassesWithProgramCourse = () => {
  const { organization } = useOrganization()

  const {
    infiniteData,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetching,
    isError,
    error,
    isInitialLoad,
    handleSearch
  } = useFiltersAdminClassesWithProgramCourse(organization)

  // Map the data to the expected format
  const mappedData = useMemo(() => {
    return infiniteData.map((classItem: any) => ({
      label: classItem.display || classItem.name || classItem.code,
      value: classItem.id,
      id: classItem.id // Same as value - this is what gets sent to backend
    }))
  }, [infiniteData])

  return {
    data: mappedData,
    isPending: isLoading,
    isError,
    error,
    handleSearch,
    fetchNextPage,
    hasNextPage,
    isInitialLoad,
    isFetching,
    isLoading
  }
}
