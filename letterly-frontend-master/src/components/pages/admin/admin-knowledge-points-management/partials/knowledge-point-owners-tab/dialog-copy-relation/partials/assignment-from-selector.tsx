import { FormSelect } from '@/components/common/form/components/form-select'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../../shared/consts'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { useAssignmentsFromSelector } from '../hooks/useAssignmentsFromSelector'

export const AssignmentFromSelector = () => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetching,
    isError,
    error,
    isInitialLoad,
    handleSearch,
    selectedLesson
  } = useAssignmentsFromSelector()

  if (!selectedLesson) {
    return (
      <FormSelect
        label={FORM_LABEL[FORM_FIELD.FROM_ASSIGNMENT]}
        name={FORM_FIELD.FROM_ASSIGNMENT}
        placeholder={FORM_PLACEHOLDER.ASSIGNMENT_FROM_LESSON_FIRST}
        options={[]}
        className="w-full"
        wrapperClass="space-y-2"
      />
    )
  }

  if (isError) return <ViewError error={error} />
  if (isInitialLoad && isLoading) return <ViewLoadingSelect label />

  return (
    <FormSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.FROM_ASSIGNMENT]}
      name={FORM_FIELD.FROM_ASSIGNMENT}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.FROM_ASSIGNMENT]}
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
