import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { FormMultiSelect } from '@/components/common/form/components/form-multi-select'
import { useAssignmentsSelectorOptions } from '../hooks/useAssignmentsSelectorOptions'

export const AssignmentsMultiSelector = () => {
  const {
    data: allAssignments,
    isError,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    handleSearch,
    isInitialLoad,
    isFetching
  } = useAssignmentsSelectorOptions()

  if (isError) return <ViewError error={error} />
  if (isInitialLoad && isLoading) return <ViewLoadingSelect label />

  return (
    <FormMultiSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.ASSIGNMENTS]}
      name={FORM_FIELD.ASSIGNMENTS}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.ASSIGNMENTS]}
      options={allAssignments}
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
