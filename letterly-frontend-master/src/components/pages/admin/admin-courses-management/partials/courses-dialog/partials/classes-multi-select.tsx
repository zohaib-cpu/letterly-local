import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { FormMultiSelect } from '@/components/common/form/components/form-multi-select'
import { useFiltersAdminClasses } from '@/hooks/infiniteDynamicFilters/useFiltersAdminClasses'
import { useOrganization } from '@/hooks/useOrganization'

export const ClassesMultiSelect = () => {
  const { organization } = useOrganization()
  const {
    infiniteData: allClasses,
    isError,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    handleSearch,
    isInitialLoad,
    isFetching
  } = useFiltersAdminClasses(organization)

  if (isError) return <ViewError error={error} />
  if (isInitialLoad && isLoading) return <ViewLoadingSelect label />

  return (
    <FormMultiSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.CLASS_IDS]}
      name={FORM_FIELD.CLASS_IDS}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.CLASS_IDS]}
      options={allClasses}
      className="w-full"
      onSearch={handleSearch}
      onLoadMore={fetchNextPage}
      isLoading={!isInitialLoad && isFetching}
      hasMore={hasNextPage}
      infiniteScroll={true}
      searchQuery={true}
    />
  )
}
