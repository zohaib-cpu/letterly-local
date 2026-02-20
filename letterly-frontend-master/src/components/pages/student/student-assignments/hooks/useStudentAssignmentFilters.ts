import { useOrganization } from '@/hooks/useOrganization'
import { useFilters } from '@/services/query/useFilters'
import { FilterData } from '@/components/common/filters/types'

export const useStudentAssignmentFilters = () => {
  const { organization } = useOrganization()
  const {
    data: filtersData,
    isPending: isFiltersPending,
    isError: isFiltersError,
    error: filtersError
  } = useFilters([{ organization }])

  const filterData: FilterData = {
    assignmentType: {
      data: filtersData?.assignmentTypeSelectOptions,
      isPending: isFiltersPending,
      isError: isFiltersError,
      error: filtersError
    },
    assignmentProgress: {
      data: filtersData?.assignmentProgress,
      isPending: isFiltersPending,
      isError: isFiltersError,
      error: filtersError
    },
    assignmentStatus: {
      data: filtersData?.assignmentStatus,
      isPending: isFiltersPending,
      isError: isFiltersError,
      error: filtersError
    }
  }

  return filterData
}
