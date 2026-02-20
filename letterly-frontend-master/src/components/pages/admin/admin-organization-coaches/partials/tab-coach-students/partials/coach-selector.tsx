import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { useEffect } from 'react'
import { useCoachStudentsContext } from './coach-students-provider'
import { Select } from '@/components/common/form/components/form-select'
import { useFiltersAdminCoaches } from '@/hooks/infiniteDynamicFilters/useFiltersAdminCoaches'
import { useOrganization } from '@/hooks/useOrganization'

export const CoachSelector = () => {
  const { organization } = useOrganization()
  const {
    infiniteData: data,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetching,
    isError,
    error,
    isInitialLoad,
    handleSearch
  } = useFiltersAdminCoaches(organization)

  const { selectedCoach, handleCoachSelect, clearCoach, syncCoachWithOptions } =
    useCoachStudentsContext()

  useEffect(() => {
    if (data) {
      syncCoachWithOptions(data)
    }
  }, [data, syncCoachWithOptions])

  if (isError) return <ViewError error={error} />
  if (isInitialLoad && isLoading) return <ViewLoadingSelect className="w-full max-w-80" />

  return (
    <Select
      options={data}
      placeholder="Select coach..."
      value={selectedCoach}
      onChange={handleCoachSelect}
      onClear={clearCoach}
      onLoadMore={fetchNextPage}
      hasMore={hasNextPage}
      isLoading={!isInitialLoad && isFetching}
      infiniteScroll={true}
      searchQuery={true}
      onSearch={handleSearch}
      className="max-w-80 w-full"
      showClearButton
    />
  )
}
