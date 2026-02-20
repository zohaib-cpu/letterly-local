import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { FormSelect } from '@/components/common/form/components/form-select'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from './consts'
import { useRubricNamesSelector } from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubric-types/partials/dialog-rubric-types/hooks/useRubricNamesSelector'

export const RubricNameFormSelector = () => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetching,
    isError,
    error,
    isInitialLoad,
    handleSearch
  } = useRubricNamesSelector()

  if (isError) return <ViewError error={error} />
  if (isInitialLoad && isLoading) return <ViewLoadingSelect label />

  return (
    <FormSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.RUBRIC_NAME_ID]}
      name={FORM_FIELD.RUBRIC_NAME_ID}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.RUBRIC_NAME_ID]}
      options={data}
      onLoadMore={fetchNextPage}
      hasMore={hasNextPage}
      isLoading={!isInitialLoad && isFetching}
      infiniteScroll={true}
      searchQuery={true}
      onSearch={handleSearch}
      className="w-full"
      wrapperClass="space-y-2"
    />
  )
}
