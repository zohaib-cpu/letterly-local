import { FILTERS_DEFINITION } from '@/components/pages/admin/admin-organization-billing-history/consts'
import React from 'react'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FiltersContextValue } from '@/context/filters/types'
import { useOrganization } from '@/hooks/useOrganization'
import { useFiltersAdminPrograms } from '@/hooks/infiniteDynamicFilters/useFiltersAdminPrograms'
import { useFiltersAdminCourses } from '@/hooks/infiniteDynamicFilters/useFiltersAdminCourses'
import { useFiltersAdminClasses } from '@/hooks/infiniteDynamicFilters/useFiltersAdminClasses'

export const FiltersBillingHeader: React.FC<FiltersContextValue> = (props) => {
  const { organization } = useOrganization()
  const programsData = useFiltersAdminPrograms(organization)
  const coursesData = useFiltersAdminCourses(organization, {
    programId: Array.isArray(props.filterValues.programId)
      ? props.filterValues.programId.map((id) => Number(id))
      : []
  })
  const classesData = useFiltersAdminClasses(organization, {
    courseId: Array.isArray(props.filterValues.courseId)
      ? props.filterValues.courseId.map((id) => Number(id))
      : []
  })

  return (
    <FiltersHeader
      header="Billing History"
      filtersDefinition={FILTERS_DEFINITION}
      filtersData={{
        programId: {
          data: programsData.infiniteData,
          isLoading: programsData.isLoading,
          isFetching: programsData.isFetching,
          isError: programsData.isError,
          error: programsData.error,
          fetchNextPage: programsData.fetchNextPage,
          hasNextPage: programsData.hasNextPage,
          handleSearch: programsData.handleSearch
        },
        courseId: {
          data: coursesData.infiniteData,
          isLoading: coursesData.isLoading,
          isFetching: coursesData.isFetching,
          isError: coursesData.isError,
          error: coursesData.error,
          fetchNextPage: coursesData.fetchNextPage,
          hasNextPage: coursesData.hasNextPage,
          handleSearch: coursesData.handleSearch
        },
        classId: {
          data: classesData.infiniteData,
          isLoading: classesData.isLoading,
          isFetching: classesData.isFetching,
          isError: classesData.isError,
          error: classesData.error,
          fetchNextPage: classesData.fetchNextPage,
          hasNextPage: classesData.hasNextPage,
          handleSearch: classesData.handleSearch
        }
      }}
      isSearchVisible={true}
      isFiltersVisible={true}
      {...props}
    />
  )
}
