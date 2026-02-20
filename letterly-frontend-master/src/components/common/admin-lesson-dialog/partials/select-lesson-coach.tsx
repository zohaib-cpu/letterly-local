import { FormSelect } from '@/components/common/form/components/form-select'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { useFiltersAdminCoaches } from '@/hooks/infiniteDynamicFilters/useFiltersAdminCoaches'
import { useOrganization } from '@/hooks/useOrganization'

export const SelectLessonCoach = () => {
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
  } = useFiltersAdminCoaches(organization)

  if (isError) return <ViewError error={error} />
  if (isInitialLoad && isLoading) return <ViewLoadingSelect label />

  return (
    <FormSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.LESSON_COACH]}
      name={FORM_FIELD.LESSON_COACH}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.LESSON_COACH]}
      options={coaches}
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
