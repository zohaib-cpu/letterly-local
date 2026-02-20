import { FormSelect } from '@/components/common/form/components/form-select'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { useOrganization } from '@/hooks/useOrganization'
import { useFiltersAdminClasses } from '@/hooks/infiniteDynamicFilters/useFiltersAdminClasses'

export const SelectorClass = () => {
  const { organization } = useOrganization()

  const {
    infiniteData: coaches,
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
    <FormSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.CLASS]}
      name={FORM_FIELD.CLASS}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.CLASS]}
      required
      options={coaches}
      className="w-full"
      wrapperClass="space-y-2"
      onSearch={handleSearch}
      onLoadMore={fetchNextPage}
      isLoading={!isInitialLoad && isFetching}
      hasMore={hasNextPage}
      infiniteScroll
      searchQuery
    />
  )
}
